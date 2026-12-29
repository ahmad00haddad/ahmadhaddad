import { useEffect, type ReactNode } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Modal } from "@/components/Modal";
import { WorkView } from "@/components/WorkView";
import { WORK_DETAILS } from "@/lib/work-details";
import { track } from "@/lib/track";

/** Pages that show the popup: it opens from ?work=<id>, so the page behind never changes. */
type Host = "/" | "/work";

/**
 * Card link to a work. A click opens the popup in place, while the address bar, search engines and
 * "open in new tab" get the work's own page.
 */
export function WorkLink({
  id,
  host,
  className,
  children,
}: {
  id: string;
  host: Host;
  className?: string;
  children: ReactNode;
}) {
  const { i18n } = useTranslation();
  const { slug } = WORK_DETAILS[id];
  return (
    <Link
      to={host}
      search={{ work: id }}
      mask={{
        to: i18n.language === "ar" ? "/work/$slug" : "/en/work/$slug",
        params: { slug },
        unmaskOnReload: true,
      }}
      resetScroll={false}
      className={className}
    >
      {children}
    </Link>
  );
}

export function WorkPopup({ id, host }: { id: string | undefined; host: Host }) {
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const router = useRouter();
  const navigate = useNavigate();
  const details = id ? WORK_DETAILS[id] : undefined;

  useEffect(() => {
    if (id && WORK_DETAILS[id])
      track("work_open", { title: WORK_DETAILS[id].ar.title, workId: id });
  }, [id]);

  const close = () => {
    if (router.history.canGoBack()) router.history.back();
    else navigate({ to: host, search: {}, replace: true, resetScroll: false });
  };

  return (
    <Modal
      open={!!details}
      onClose={close}
      label={details?.[isAr ? "ar" : "en"].title ?? ""}
      isAr={isAr}
    >
      {id && details && (
        <div className="p-4 pt-16 sm:p-8 sm:pt-16">
          <WorkView key={id} id={id} details={details} isAr={isAr} heading="h2" />
        </div>
      )}
    </Modal>
  );
}
