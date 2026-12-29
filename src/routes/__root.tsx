import type { ErrorComponentProps } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

import appCss from "../styles.css?url";
import antonLatin from "../assets/fonts/anton-latin.woff2?url";
import interLatin from "../assets/fonts/inter-latin.woff2?url";
import rakkasArabic from "../assets/fonts/rakkas-arabic.woff2?url";
import rakkasLatin from "../assets/fonts/rakkas-latin.woff2?url";
import tajawalArabic from "../assets/fonts/tajawal-400-arabic.woff2?url";
import tajawalLatin from "../assets/fonts/tajawal-400-latin.woff2?url";
import tajawalBoldArabic from "../assets/fonts/tajawal-700-arabic.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { isEnglishPath, VISITOR_LANG_SCRIPT } from "../i18n";
import { SITE_URL } from "../lib/profile";
import { loadForSsr } from "../lib/ssr-content";
import { track, trackTime } from "../lib/track";
import { I18nBoundary } from "../components/I18nBoundary";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { LogoIntro, LOGO_INTRO_SCRIPT } from "@/components/LogoIntro";
import { PageTransition } from "../components/PageTransition";

const SHARE_IMAGE = `${SITE_URL}/og-image.jpg`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => ({ settings: await loadForSsr<{ key: string; value: any }>("site_settings") }),
  staleTime: Infinity,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ahmad Haddad - Cinematographer" },
      {
        name: "description",
        content:
          "الموقع الرسمي لأحمد حدّاد — مصور سينمائي، صانع أفلام، مصور فوتوغراف، وملوّن سينمائي من الأردن.",
      },
      { name: "author", content: "Ahmad Haddad" },
      { property: "og:title", content: "Ahmad Haddad - Cinematographer" },
      {
        property: "og:description",
        content: "أعمال سينمائية، إعلانات، تصوير فوتوغراف، وتلوين سينمائي.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:site_name", content: "Ahmad Haddad" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "أحمد حدّاد، مصور سينمائي" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    scripts: [
      { children: LANG_PENDING_SCRIPT },
      { children: LOGO_INTRO_SCRIPT },
      {
        children: `if(!/^\\/(admin|auth)/.test(location.pathname)){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zivgnisje0");}`,
      },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon.png?v=3" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=3" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Fonts visible on first paint, fetched before the stylesheet asks for them.
const ARABIC_FONTS = [rakkasArabic, rakkasLatin, tajawalArabic, tajawalLatin, tajawalBoldArabic];
const ENGLISH_PAGE_FONTS = [rakkasLatin, interLatin];
const SAVED_ENGLISH_FONTS = [antonLatin, interLatin];

// Pages are served in Arabic. An English visitor would see Arabic text and fonts first,
// so the page stays hidden until I18nBoundary switches it (3s limit in case scripts fail).
const LANG_PENDING_SCRIPT = `${VISITOR_LANG_SCRIPT}try{if(window.__visitorLang==="en"&&!/^\\/en(\\/|$)/.test(location.pathname)){var d=document.documentElement;d.classList.add("lang-pending");setTimeout(function(){d.classList.remove("lang-pending")},3000);${JSON.stringify(SAVED_ENGLISH_FONTS)}.forEach(function(h){var l=document.createElement("link");l.rel="preload";l.as="font";l.type="font/woff2";l.crossOrigin="anonymous";l.href=h;document.head.appendChild(l)})}}catch(e){}`;

function RootShell({ children }: { children: ReactNode }) {
  const isEnglishPage = useRouterState({ select: (s) => isEnglishPath(s.location.pathname) });
  return (
    <html lang={isEnglishPage ? "en" : "ar"} dir={isEnglishPage ? "ltr" : "rtl"} suppressHydrationWarning>
      <head>
        {(isEnglishPage ? ENGLISH_PAGE_FONTS : ARABIC_FONTS).map((href) => (
          <link key={href} rel="preload" as="font" type="font/woff2" href={href} crossOrigin="anonymous" />
        ))}
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  // Fetch the other pages' code while the visitor reads, so a click opens them at once.
  useEffect(() => {
    let idle: number | undefined;
    const preload = () => {
      for (const to of ["/work", "/about", "/services", "/contact", "/"] as const) {
        router.preloadRoute({ to }).catch(() => {});
      }
    };
    const timer = setTimeout(() => {
      if ("requestIdleCallback" in window) idle = requestIdleCallback(preload, { timeout: 3000 });
      else preload();
    }, 1500);
    return () => {
      clearTimeout(timer);
      if (idle !== undefined) cancelIdleCallback(idle);
    };
  }, [router]);

  useEffect(() => {
    track("page_view");
    return trackTime(pathname);
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <I18nBoundary>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <Outlet />
            </main>
            <Footer />
            <PageTransition />
            {pathname === "/" && <LogoIntro />}
          </div>
        </I18nBoundary>
      </MotionConfig>
    </QueryClientProvider>
  );
}
