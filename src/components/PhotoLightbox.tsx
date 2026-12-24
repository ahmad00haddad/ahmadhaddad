import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type Props = {
  photo: { src: string; title: string } | null;
  isAr: boolean;
  onClose: () => void;
  /** Given only when the photo has a letter. */
  onReadLetter?: () => void;
};

/** Full-screen view of one photo, uncropped and in its own colours. */
export function PhotoLightbox({ photo, isAr, onClose, onReadLetter }: Props) {
  const isOpen = photo !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[var(--ink)]/95 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label={isAr ? "إغلاق" : "Close"}
            className="elastic-press absolute right-4 top-4 z-[2] grid size-10 place-items-center rounded-full bg-[var(--ink)]/70 text-cream"
          >
            <X className="size-5" />
          </button>
          <img
            src={photo.src}
            alt={photo.title}
            onClick={(e) => e.stopPropagation()}
            className="min-h-0 max-w-full rounded-sm object-contain"
          />
          <div
            dir={isAr ? "rtl" : "ltr"}
            onClick={(e) => e.stopPropagation()}
            className="flex shrink-0 flex-wrap items-center justify-center gap-4 text-sm text-cream"
          >
            <span>{photo.title}</span>
            {onReadLetter && (
              <button
                type="button"
                onClick={onReadLetter}
                className="elastic-press rounded-full bg-[var(--cream)] px-4 py-2 text-xs font-bold text-[var(--ink)]"
              >
                {isAr ? "اقرأ الرسالة" : "Read the letter"}
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
