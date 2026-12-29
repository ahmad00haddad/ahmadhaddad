import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Loader2, BarChart3, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin-stats")({
  head: () => ({ meta: [{ title: "إحصائيات الزوار — أحمد حدّاد" }] }),
  component: StatsPage,
});

type Ev = {
  created_at: string;
  event: string;
  path: string | null;
  work_id: string | null;
  title: string | null;
  visitor_id: string | null;
  referrer: string | null;
  device: string | null;
};

const PAGE_NAMES: Record<string, string> = {
  "/": "الرئيسية",
  "/work": "الأعمال",
  "/about": "نبذة عني",
  "/services": "الخدمات والأسعار",
  "/contact": "تواصل",
  "/cv": "السيرة الذاتية",
};

function tally<T>(rows: T[], key: (row: T) => string | null | undefined) {
  const map = new Map<string, number>();
  rows.forEach((row) => {
    const k = key(row);
    if (k) map.set(k, (map.get(k) ?? 0) + 1);
  });
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}

type Visit = {
  id: string;
  start: number;
  seconds: number | null;
  pages: string[];
  source: string | null;
  device: string | null;
};

const VISIT_GAP = 30 * 60_000;

// One visit = one visitor's events with no pause longer than 30 minutes.
function buildVisits(rows: Ev[]): Visit[] {
  const byVisitor = new Map<string, { from: number; to: number; e: Ev }[]>();
  rows.forEach((e) => {
    if (!e.visitor_id) return;
    const to = Date.parse(e.created_at);
    // A time_spent row is written when the visitor leaves, so it started earlier.
    const from = to - (e.event === "time_spent" ? (Number(e.title) || 0) * 1000 : 0);
    const list = byVisitor.get(e.visitor_id) ?? [];
    list.push({ from, to, e });
    byVisitor.set(e.visitor_id, list);
  });

  const visits: Visit[] = [];
  byVisitor.forEach((list, visitor) => {
    list.sort((a, b) => a.to - b.to);
    let group: typeof list = [];
    const close = () => {
      if (group.length === 0) return;
      const start = Math.min(...group.map((g) => g.from));
      const timed = group.filter((g) => g.e.event === "time_spent");
      // Visits recorded before time tracking: first-to-last event is a minimum estimate.
      const span = Math.round((group[group.length - 1]!.to - start) / 1000);
      const measured = timed.reduce((sum, g) => sum + (Number(g.e.title) || 0), 0);
      visits.push({
        id: visitor + start,
        start,
        seconds: timed.length > 0 ? measured : span > 0 ? span : null,
        pages: [...new Set(group.map((g) => pageName(g.e.path)).filter(Boolean))],
        source: group.find((g) => g.e.referrer)?.e.referrer ?? null,
        device: group[0]!.e.device,
      });
      group = [];
    };
    list.forEach((item) => {
      const last = group[group.length - 1];
      if (last && item.from - last.to > VISIT_GAP) close();
      group.push(item);
    });
    close();
  });
  return visits.sort((a, b) => b.start - a.start);
}

function pageName(path: string | null) {
  return path ? PAGE_NAMES[path] ?? path : "";
}

function duration(seconds: number | null) {
  if (seconds === null) return "غير معروف";
  if (seconds < 60) return `${seconds} ث`;
  return `${Math.floor(seconds / 60)} د ${seconds % 60} ث`;
}

const BUCKETS: [string, number][] = [
  ["خرج بسرعة (أقل من 10 ث)", 10],
  ["10 – 30 ث", 30],
  ["30 ث – دقيقتان", 120],
  ["2 – 5 دقائق", 300],
  ["أكثر من 5 دقائق", Infinity],
];

function timeStats(rows: Ev[]) {
  const visits = buildVisits(rows);
  const known = visits.map((v) => v.seconds).filter((s): s is number => s !== null).sort((a, b) => a - b);
  const mid = Math.floor(known.length / 2);
  const median = known.length === 0 ? null : known.length % 2 ? known[mid]! : Math.round((known[mid - 1]! + known[mid]!) / 2);

  // Average time per page, per visit.
  const perPage = new Map<string, number>();
  const perPageVisits = new Map<string, Set<string>>();
  rows.forEach((e) => {
    if (e.event !== "time_spent" || !e.path) return;
    const name = pageName(e.path);
    perPage.set(name, (perPage.get(name) ?? 0) + (Number(e.title) || 0));
    const seen = perPageVisits.get(name) ?? new Set<string>();
    const at = Date.parse(e.created_at);
    const visit = visits.find((v) => v.id.startsWith(e.visitor_id ?? "") && v.start <= at);
    seen.add(visit?.id ?? e.created_at);
    perPageVisits.set(name, seen);
  });

  return {
    visits,
    median,
    quick: known.length === 0 ? null : Math.round((known.filter((s) => s < 10).length / known.length) * 100),
    buckets: known.length === 0 ? [] : BUCKETS.map(([label, max], i): [string, number] => [
      label,
      known.filter((s) => s < max && s >= (BUCKETS[i - 1]?.[1] ?? 0)).length,
    ]),
    pageTimes: [...perPage.entries()]
      .map(([name, total]): [string, number] => [name, Math.round(total / perPageVisits.get(name)!.size)])
      .sort((a, b) => b[1] - a[1]),
  };
}

function Visits({ visits }: { visits: Visit[] }) {
  return (
    <section className="rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-5">
      <h2 className="mb-4 text-sm font-bold text-[var(--cream)]">آخر الزيارات ومدتها</h2>
      {visits.length === 0 ? (
        <p className="text-xs text-[var(--cream)]/50">لا توجد بيانات بعد.</p>
      ) : (
        <ul className="space-y-2">
          {visits.slice(0, 20).map((v) => (
            <li key={v.id} className="rounded-sm bg-[var(--cream)]/5 px-3 py-2 text-xs text-[var(--cream)]">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-[var(--cream)]/60">{new Date(v.start).toLocaleString("ar")}</span>
                <span className="font-bold">{duration(v.seconds)}</span>
              </div>
              <div className="mt-1 text-[var(--cream)]/80">
                {v.source === "direct" ? "رابط مباشر" : v.source || "غير معروف"} · {v.device === "mobile" ? "موبايل" : "كمبيوتر"} · {v.pages.join("، ") || "—"}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Card({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-5">
      <div className="text-xs text-[var(--cream)]/60">{label}</div>
      <div className="mt-2 font-display text-4xl font-bold text-[var(--cream)]">{value}</div>
    </div>
  );
}

function Table({ title, rows, format }: { title: string; rows: [string, number][]; format?: (n: number) => string }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <section className="rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-5">
      <h2 className="mb-4 text-sm font-bold text-[var(--cream)]">{title}</h2>
      {rows.length === 0 ? (
        <p className="text-xs text-[var(--cream)]/50">لا توجد بيانات بعد.</p>
      ) : (
        <ul className="space-y-2">
          {rows.slice(0, 10).map(([name, count]) => (
            <li key={name} className="relative overflow-hidden rounded-sm bg-[var(--cream)]/5 px-3 py-2 text-xs text-[var(--cream)]">
              <span
                className="absolute inset-y-0 start-0 bg-[var(--cinema)]/40"
                style={{ width: `${(count / max) * 100}%` }}
              />
              <span className="relative flex justify-between gap-4">
                <span className="truncate">{name}</span>
                <span className="font-bold">{format ? format(count) : count}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const EVENT_LABEL: Record<string, string> = {
  letter_open: "قرأ رسالة",
  work_open: "فتح عمل",
  video_play: "شغّل فيديو",
  cv_open: "فتح السيرة الذاتية",
  share: "شارك",
  shared_link_visit: "دخل من رابط مشارك إلى",
};

function Contacts({ rows }: { rows: Ev[] }) {
  const submits = rows.filter((e) => e.event === "contact_submit" && e.visitor_id);
  if (submits.length === 0) {
    return (
      <section className="rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-5">
        <h2 className="mb-4 text-sm font-bold text-[var(--cream)]">من تواصل معك وماذا شاهد قبل ذلك</h2>
        <p className="text-xs text-[var(--cream)]/50">لا توجد رسائل تواصل بعد.</p>
      </section>
    );
  }
  return (
    <section className="rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-5">
      <h2 className="mb-4 text-sm font-bold text-[var(--cream)]">من تواصل معك وماذا شاهد قبل ذلك</h2>
      <ul className="space-y-4">
        {submits.map((sub) => {
          const journey = rows
            .filter((e) => e.visitor_id === sub.visitor_id && e.created_at <= sub.created_at)
            .sort((a, b) => a.created_at.localeCompare(b.created_at));
          const source = journey.find((e) => e.referrer)?.referrer;
          const pages = [...new Set(journey.filter((e) => e.event === "page_view").map((e) => (e.path ? PAGE_NAMES[e.path] ?? e.path : "")))].filter(Boolean);
          const actions = journey.filter((e) => EVENT_LABEL[e.event] && e.title);
          return (
            <li key={sub.created_at + sub.visitor_id} className="rounded-sm bg-[var(--cream)]/5 p-4 text-xs text-[var(--cream)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-base font-bold">{sub.title || "بدون اسم"}</span>
                <span className="text-[var(--cream)]/50">{new Date(sub.created_at).toLocaleString("ar")}</span>
              </div>
              <div className="mt-2 space-y-1 text-[var(--cream)]/80">
                <div>دخل من: {source === "direct" ? "رابط مباشر" : source || "غير معروف"} · {sub.device === "mobile" ? "موبايل" : "كمبيوتر"}</div>
                <div>الصفحات: {pages.join(" ← ") || "—"}</div>
                {actions.length > 0 && (
                  <div>
                    {actions.map((a, i) => (
                      <div key={i}>• {EVENT_LABEL[a.event]}: {a.title}</div>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function StatsPage() {
  const [days, setDays] = useState(30);
  const [rows, setRows] = useState<Ev[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // The owner's own visits should not be counted.
    localStorage.setItem("no_track", "1");
  }, []);

  useEffect(() => {
    setRows(null);
    setError(null);
    const since = new Date(Date.now() - days * 86400000).toISOString();
    let cancelled = false;
    void (async () => {
      // The API returns at most 1000 rows per request, so read in pages.
      const all: Ev[] = [];
      while (all.length < 20000) {
        const { data, error: err } = await (supabase as any)
          .from("site_events")
          .select("created_at,event,path,work_id,title,visitor_id,referrer,device")
          .gte("created_at", since)
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .range(all.length, all.length + 999);
        if (cancelled) return;
        if (err) return setError(err.message);
        if (!data?.length) break;
        all.push(...(data as Ev[]));
      }
      setRows(all);
    })();
    return () => {
      cancelled = true;
    };
  }, [days]);

  const stats = useMemo(() => {
    const r = rows ?? [];
    const views = r.filter((e) => e.event === "page_view");
    const opens = r.filter((e) => e.event === "letter_open");
    const shares = r.filter((e) => e.event === "share");
    const arrivals = r.filter((e) => e.event === "shared_link_visit");
    return {
      time: timeStats(r),
      views: views.length,
      visitors: new Set(r.map((e) => e.visitor_id).filter(Boolean)).size,
      opens: opens.length,
      shares: shares.length,
      arrivals: arrivals.length,
      pages: tally(views, (e) => (e.path ? PAGE_NAMES[e.path] ?? e.path : null)),
      letters: tally(opens, (e) => e.title),
      shared: tally(shares, (e) => e.title),
      sharedVisits: tally(arrivals, (e) => e.title),
      referrers: tally(r, (e) => e.referrer),
      devices: tally(views, (e) => (e.device === "mobile" ? "موبايل" : e.device === "desktop" ? "كمبيوتر" : null)),
      daily: tally(views, (e) => e.created_at.slice(0, 10)).sort((a, b) => b[0].localeCompare(a[0])),
    };
  }, [rows]);

  return (
    <div dir="rtl" className="min-h-[calc(100svh-65px)] bg-[var(--ink)]">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[var(--cream)]">
            <BarChart3 className="size-7 text-[var(--cinema)]" />
            <h1 className="font-display text-2xl font-bold">إحصائيات الزوار</h1>
          </div>
          <div className="flex items-center gap-2">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`rounded-sm px-4 py-2 text-xs font-bold ${
                  days === d
                    ? "bg-[var(--cinema)] text-[var(--cream)]"
                    : "border border-[var(--cream)]/15 text-[var(--cream)]/70 hover:border-[var(--cinema)]"
                }`}
              >
                آخر {d} يوم
              </button>
            ))}
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--cream)]/15 px-4 py-2 text-xs font-bold text-[var(--cream)]/70 hover:border-[var(--cinema)]"
            >
              لوحة التحكم <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {error ? (
          <p className="rounded-sm border border-[var(--cinema)]/50 p-4 text-sm text-[var(--cream)]">
            تعذّر تحميل البيانات: {error}
          </p>
        ) : rows === null ? (
          <div className="grid h-60 place-items-center">
            <Loader2 className="size-6 animate-spin text-[var(--cream)]/60" />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
              <Card label="زوار (أجهزة مختلفة)" value={stats.visitors} />
              <Card label="مشاهدات الصفحات" value={stats.views} />
              <Card label="رسائل فُتحت" value={stats.opens} />
              <Card label="مرات المشاركة" value={stats.shares} />
              <Card label="دخول من رابط مشارك" value={stats.arrivals} />
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              <Card label="عدد الزيارات" value={stats.time.visits.length} />
              <Card label="مدة البقاء المعتادة (الوسيط)" value={duration(stats.time.median)} />
              <Card label="خرجوا خلال أقل من 10 ثوانٍ" value={stats.time.quick === null ? "—" : `${stats.time.quick}%`} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Table title="كم بقي الزوار" rows={stats.time.buckets} />
              <Table title="متوسط وقت التصفح لكل صفحة" rows={stats.time.pageTimes} format={duration} />
            </div>
            <Visits visits={stats.time.visits} />
            <Contacts rows={rows} />
            <div className="grid gap-4 md:grid-cols-2">
              <Table title="الرسائل الأكثر قراءة" rows={stats.letters} />
              <Table title="الأعمال الأكثر مشاركة" rows={stats.shared} />
              <Table title="دخلوا من رابط مشارك إلى" rows={stats.sharedVisits} />
              <Table title="الصفحات الأكثر زيارة" rows={stats.pages} />
              <Table title="من أين جاؤوا" rows={stats.referrers} />
              <Table title="الجهاز" rows={stats.devices} />
              <Table title="المشاهدات يوميًا" rows={stats.daily} />
            </div>
            <p className="text-xs text-[var(--cream)]/40">
              زياراتك أنت لا تُحتسب بعد فتح هذه الصفحة من هذا المتصفح. الوقت يُحسب فقط والصفحة ظاهرة أمام الزائر. الزيارات الأقدم من إضافة هذه الميزة مدتها تقديرية (حد أدنى) أو غير معروفة.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
