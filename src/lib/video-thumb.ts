// Small copies of the video covers, so opening a work loads nothing from YouTube or Facebook
// until the visitor presses play.
const files = import.meta.glob<string>("../assets/video-thumbs/*.webp", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

export function videoThumb(id: string): string | undefined {
  return files[`../assets/video-thumbs/${id}.webp`];
}
