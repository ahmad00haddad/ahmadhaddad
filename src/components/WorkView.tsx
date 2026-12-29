import { useState } from "react";
import { Check, ExternalLink, Share2 } from "lucide-react";
import { useWorkVideos } from "@/components/WorkVideos";
import { KIND_LABEL, type WorkDetails } from "@/lib/work-details";
import { track } from "@/lib/track";

const pillCls =
  "elastic-press inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-bold text-cream transition-colors hover:border-cinema hover:bg-cinema";

type Props = { id: string; details: WorkDetails; isAr: boolean; heading: "h1" | "h2" };

/** Videos, text and links of one work: the same content in the popup and on its own page. */
export function WorkView({ id, details, isAr, heading: Heading }: Props) {
  const lang = isAr ? "ar" : "en";
  const { title, text } = details[lang];
  const credits = details.credits?.[lang] ?? [];
  const { player, strip, portrait } = useWorkVideos({
    videos: details.videos,
    workTitle: title,
    isAr,
  });
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}${isAr ? "" : "/en"}/work/${details.slug}`;
    track("share", { title: details.ar.title, workId: id });
    if (navigator.share) {
      // Rejects when the visitor closes the share sheet; nothing else to do then.
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(isAr ? "انسخ الرابط" : "Copy link", url);
    }
  };

  return (
    <article
      className={
        portrait ? "grid gap-6 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-8" : "space-y-6"
      }
    >
      <div>{player}</div>
      <div className="min-w-0 space-y-6">
        <div>
          <p className="eyebrow">
            {KIND_LABEL[details.kind][lang]}
            {details.year ? ` · ${details.year}` : ""}
          </p>
          <Heading className="mt-2 font-title text-2xl leading-snug text-cream md:text-3xl">
            {title}
          </Heading>
          {text.map((p) => (
            <p key={p} className="mt-3 max-w-2xl text-[15px] leading-loose text-muted-foreground">
              {p}
            </p>
          ))}
          {details.role && (
            <p className="mt-4 text-sm text-cream">
              <span className="text-muted-foreground">
                {isAr ? "دور أحمد حدّاد: " : "Ahmad Haddad’s role: "}
              </span>
              {details.role[lang]}
            </p>
          )}
          {credits.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {credits.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </div>

        {strip}

        <div className="flex flex-wrap gap-2">
          {details.behance && (
            <a href={details.behance} target="_blank" rel="noreferrer" className={pillCls}>
              {isAr ? "المشروع كاملاً على Behance" : "Full project on Behance"}{" "}
              <ExternalLink className="size-3.5" />
            </a>
          )}
          {details.link && (
            <a href={details.link} target="_blank" rel="noreferrer" className={pillCls}>
              {isAr ? "موقع المشروع" : "Project website"} <ExternalLink className="size-3.5" />
            </a>
          )}
          <button type="button" onClick={share} className={pillCls}>
            {copied ? <Check className="size-3.5" /> : <Share2 className="size-3.5" />}
            {copied ? (isAr ? "تم نسخ الرابط" : "Link copied") : isAr ? "شارك" : "Share"}
          </button>
        </div>
      </div>
    </article>
  );
}
