import { useRef, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import type { WorkVideo } from "@/lib/work-details";
import { videoThumb } from "@/lib/video-thumb";
import { track } from "@/lib/track";

const reelUrl = (id: string) => `https://www.facebook.com/reel/${id}/`;

function playerUrl(v: WorkVideo) {
  return v.facebook
    ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(reelUrl(v.id))}&show_text=false&autoplay=true`
    : `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`;
}

function duration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;
}

type Props = { videos: WorkVideo[]; workTitle: string; isAr: boolean };

/** One player. A project with several videos gets a strip of covers to switch between them. */
export function useWorkVideos({ videos, workTitle, isAr }: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const video = videos[index];
  const lang = isAr ? "ar" : "en";
  const name = (v: WorkVideo) => v.title?.[lang] ?? workTitle;
  const ratio = video.w / video.h;

  const play = (i: number) => {
    setIndex(i);
    setPlaying(true);
    // On a phone the strip sits below the player, which may be out of view.
    playerRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    track("video_play", {
      title: `${workTitle}${videos[i].title ? ` | ${videos[i].title!.ar}` : ""}`,
    });
  };

  const player = (
    <div
      ref={playerRef}
      className="mx-auto scroll-m-16"
      // Never taller than the screen, whatever the shape of the film.
      style={{ width: `min(100%, calc(58dvh * ${ratio.toFixed(4)}))` }}
    >
      <div className="relative overflow-hidden rounded-sm bg-black" style={{ aspectRatio: ratio }}>
        {playing ? (
          <iframe
            key={video.id}
            src={playerUrl(video)}
            title={name(video)}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => play(index)}
            aria-label={`${isAr ? "شغّل" : "Play"}: ${name(video)}`}
            className="group absolute inset-0 size-full"
          >
            <img
              src={videoThumb(video.id)}
              alt={name(video)}
              width={video.w}
              height={video.h}
              className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-[var(--ink)]/20" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-full bg-cinema text-cream shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="size-6 translate-x-0.5 fill-current" />
              </span>
            </span>
            <span
              dir="ltr"
              className="absolute bottom-2 left-2 rounded-sm bg-[var(--ink)]/80 px-2 py-0.5 text-xs tabular-nums text-cream"
            >
              {duration(video.seconds)}
            </span>
          </button>
        )}
      </div>
      {video.facebook && (
        <a
          href={reelUrl(video.id)}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-cream"
        >
          {isAr ? "شاهده على فيسبوك" : "Watch on Facebook"} <ExternalLink className="size-3" />
        </a>
      )}
    </div>
  );

  const strip = videos.length > 1 && (
    <div>
      <h3 className="font-title text-sm text-cream">
        {isAr ? "فيديوهات المشروع" : "Videos in this project"}{" "}
        <span className="font-normal text-muted-foreground">({videos.length})</span>
      </h3>
      <ul className="mt-3 flex snap-x gap-3 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible">
        {videos.map((v, i) => {
          const portrait = v.h > v.w;
          return (
            <li key={v.id} className={`shrink-0 snap-start ${portrait ? "w-20" : "w-36"}`}>
              <button
                type="button"
                onClick={() => play(i)}
                aria-pressed={i === index}
                className="elastic-press-soft group block w-full text-start"
              >
                <span
                  className={`relative block overflow-hidden rounded-sm border-2 ${i === index ? "border-cinema" : "border-transparent"}`}
                  style={{ aspectRatio: portrait ? v.w / v.h : 16 / 9 }}
                >
                  <img
                    src={videoThumb(v.id)}
                    alt=""
                    loading="lazy"
                    className={`size-full object-cover transition-opacity ${i === index ? "" : "opacity-70 group-hover:opacity-100"}`}
                  />
                  <span
                    dir="ltr"
                    className="absolute bottom-1 left-1 rounded-sm bg-[var(--ink)]/80 px-1 text-[11px] tabular-nums text-cream"
                  >
                    {duration(v.seconds)}
                  </span>
                </span>
                <span
                  className={`mt-1.5 line-clamp-2 block text-xs leading-snug ${i === index ? "text-cream" : "text-muted-foreground"}`}
                >
                  {name(v)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return { player, strip, portrait: videos[0].h > videos[0].w };
}
