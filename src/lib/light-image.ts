// Imported through the build, so each file gets a permanent address that browsers keep for a year.
const files = import.meta.glob<string>("../assets/light/*.webp", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

/** File name without its extension; scripts/optimize-images.py names its files the same way. */
function imageKey(url: string) {
  const file = url.split(/[?#]/)[0].split("/").pop() ?? "";
  return file.replace(/\.[^.]*$/, "").replace(/[^\w.-]/g, "_");
}

/** The small copy of an uploaded image when there is one, otherwise the original address. */
export function lightImage<T extends string | null | undefined>(url: T): T | string {
  return url ? (files[`../assets/light/${imageKey(url)}.webp`] ?? url) : url;
}
