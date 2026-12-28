import lightImages from "./light-images.json";

const available = new Set<string>(lightImages);

/** File name without its extension; scripts/optimize-images.py names its files the same way. */
function imageKey(url: string) {
  const file = url.split(/[?#]/)[0].split("/").pop() ?? "";
  return file.replace(/\.[^.]*$/, "").replace(/[^\w.-]/g, "_");
}

/** The small copy of an uploaded image when there is one, otherwise the original address. */
export function lightImage<T extends string | null | undefined>(url: T): T | string {
  if (!url) return url;
  const key = imageKey(url);
  return available.has(key) ? `/img/${key}.webp` : url;
}
