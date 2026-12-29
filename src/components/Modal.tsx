import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  isAr: boolean;
  children: ReactNode;
};

/** Popup over the current page. Closes with the button, the backdrop or Escape. */
export function Modal({ open, ...panel }: Props) {
  return <AnimatePresence>{open && <Panel {...panel} />}</AnimatePresence>;
}

function Panel({ onClose, label, isAr, children }: Omit<Props, "open">) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    // The page behind stays still, and keeps the width its scrollbar had.
    const page = document.documentElement.style;
    page.overflow = "hidden";
    page.scrollbarGutter = "stable";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep the keyboard inside the popup.
      const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button, iframe");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      page.overflow = "";
      page.scrollbarGutter = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[var(--ink)]/85 backdrop-blur-sm" />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        dir={isAr ? "rtl" : "ltr"}
        initial={{ scale: 0.94 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-[2] max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain [color-scheme:dark] rounded-sm border border-cream/15 bg-[var(--surface)] text-start shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
      >
        <div className="sticky top-0 z-[5] flex h-0 justify-end">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={isAr ? "إغلاق" : "Close"}
            className="elastic-press m-3 grid size-11 shrink-0 place-items-center rounded-full border border-cream/20 bg-[var(--ink)]/85 text-cream hover:bg-cinema"
          >
            <X className="size-5" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}
