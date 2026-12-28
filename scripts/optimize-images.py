"""Makes small WebP copies of the site's images in public/img and lists them in src/lib/light-images.json.

The originals (Supabase, Behance) are never changed. Run again after adding heavy images:
    python scripts/optimize-images.py
Needs Pillow. Reads the public site address and key from .env.
"""
import io, json, re, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img"
CACHE = ROOT / "node_modules" / ".cache" / "site-images"
MANIFEST = ROOT / "src" / "lib" / "light-images.json"
Image.MAX_IMAGE_PIXELS = 80_000_000
SMALL, LARGE = (500, 320), (1200, 1600)  # logos and equipment / photos and covers

env = dict(re.findall(r'^(\w+)="?([^"\r\n]+)"?', (ROOT / ".env").read_text("utf8"), re.M))
API = env["VITE_SUPABASE_URL"] + "/rest/v1/"
KEY = env["VITE_SUPABASE_PUBLISHABLE_KEY"]


def rows(query):
    request = urllib.request.Request(API + query, headers={"apikey": KEY})
    return json.load(urllib.request.urlopen(request, timeout=30))


def key_of(url):
    name = re.split(r"[?#]", url)[0].split("/")[-1]
    return re.sub(r"[^A-Za-z0-9_.-]", "_", re.sub(r"\.[^.]*$", "", name))


def image_urls(value):
    if isinstance(value, dict):
        value = list(value.values())
    if isinstance(value, list):
        return [u for v in value for u in image_urls(v)]
    if isinstance(value, str) and re.match(r"https?://[^ ]+\.(png|jpe?g|webp|avif)(\?|$)", value, re.I):
        return [value]
    return []


def download(url):
    """Keeps downloaded originals, so an interrupted run continues where it stopped."""
    saved = CACHE / key_of(url)
    if saved.exists():
        return saved.read_bytes()
    for attempt in range(4):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            raw = urllib.request.urlopen(request, timeout=20).read()
            break
        except urllib.error.HTTPError:
            raise
        except OSError:
            if attempt == 3:
                raise
    part = saved.with_name(saved.name + ".part")
    part.write_bytes(raw)
    part.replace(saved)
    return raw


def shrink(job):
    url, box = job
    try:
        raw = download(url)
        image = Image.open(io.BytesIO(raw))
        if getattr(image, "is_animated", False):
            return url, len(raw), None
        image = ImageOps.exif_transpose(image)
        profile = image.info.get("icc_profile")
        alpha = "A" in image.getbands() or "transparency" in image.info
        if alpha:
            image = image.convert("RGBA")
        elif image.mode != "RGB" and not profile:
            image = image.convert("RGB")
        if profile:  # keep the colours true once the profile is dropped
            image = ImageCms.profileToProfile(
                image, ImageCms.ImageCmsProfile(io.BytesIO(profile)), ImageCms.createProfile("sRGB"),
                outputMode="RGBA" if alpha else "RGB",
            )
        image.thumbnail(box, Image.LANCZOS)
        out = io.BytesIO()
        image.save(out, "WEBP", quality=84, method=4)
        if out.tell() > len(raw) * 0.8:
            return url, len(raw), None
        (OUT / f"{key_of(url)}.webp").write_bytes(out.getvalue())
        return url, len(raw), out.tell()
    except Exception as error:
        print("skipped", key_of(url), type(error).__name__, str(error)[:80])
        return url, 0, None


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    CACHE.mkdir(parents=True, exist_ok=True)
    jobs = {}
    for row in rows("clients?select=logo_url&published=eq.true") + rows("work_equipment?select=image_url"):
        jobs.update({u: SMALL for u in image_urls(row)})
    for row in rows("works?select=image_url&published=eq.true") + rows("site_settings?select=value"):
        jobs.update({u: LARGE for u in image_urls(row)})
    keys = [key_of(u) for u in jobs]
    twice = {k for k in keys if keys.count(k) > 1}
    assert not twice, f"two images share a file name: {twice}"
    with ThreadPoolExecutor(10) as pool:
        results = list(pool.map(shrink, jobs.items()))
    done = [r for r in results if r[2]]
    kept = {key_of(r[0]) for r in done}
    for old in OUT.glob("*.webp"):
        if old.stem not in kept:
            old.unlink()
    MANIFEST.write_text(json.dumps(sorted(kept), indent=2) + "\n", "utf8")
    print(f"{len(done)} of {len(jobs)} images: {sum(r[1] for r in done)/1e6:.1f} MB -> {sum(r[2] for r in done)/1e6:.1f} MB")
    for url, size, new in sorted(results, key=lambda r: -r[1])[:4]:
        print(f"  {size//1024} KB -> {new and new//1024} KB  {key_of(url)}")
    print("left as they are and over 300 KB:", [key_of(r[0]) for r in results if not r[2] and r[1] > 300_000])
