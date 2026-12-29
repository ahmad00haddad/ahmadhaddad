import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useSettings, type AllSettings } from "@/lib/use-settings";
import { ChangePassword } from "@/components/ChangePassword";
import { MediaUploader } from "@/components/MediaUploader";
import { clearContentCache } from "@/lib/content-cache";
import { toast } from "sonner";
import {
  Plus, Trash2, LogOut, Save, Pencil, X, Aperture, Camera,
  Settings, Image as ImageIcon, FileText, Briefcase,
  MessageSquare, Building2, Phone, Film, Loader2,
  Search, Eye, EyeOff, ExternalLink, Lock,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "لوحة التحكم — أحمد حدّاد" }] }),
  component: AdminPage,
});

type TabKey =
  | "general" | "hero" | "about" | "stats" | "services"
  | "works" | "testimonials" | "clients" | "contact" | "password";

const TABS: { key: TabKey; label: string; Icon: any }[] = [
  { key: "general", label: "العام", Icon: Settings },
  { key: "hero", label: "الهيرو", Icon: ImageIcon },
  { key: "about", label: "حول", Icon: FileText },
  { key: "stats", label: "الأرقام", Icon: Briefcase },
  { key: "services", label: "الخدمات", Icon: Film },
  { key: "works", label: "الأعمال", Icon: Briefcase },
  { key: "testimonials", label: "الآراء", Icon: MessageSquare },
  { key: "clients", label: "العملاء", Icon: Building2 },
  { key: "contact", label: "التواصل", Icon: Phone },
  { key: "password", label: "كلمة السر", Icon: Lock },
];

function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabKey>("general");
  useEffect(() => clearContentCache, []);

  const logout = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  return (
    <div dir="rtl" className="min-h-[calc(100svh-65px)] bg-[var(--ink)]">
      <header className="relative overflow-hidden border-b border-[var(--ink)]/20" style={{ backgroundColor: "var(--cinema)" }}>
        <div className="grain-layer" />
        <div className="relative z-[2] mx-auto flex max-w-7xl items-center justify-between px-6 py-5 text-[var(--cream)]">
          <div className="flex items-center gap-3">
            <Aperture className="size-7" strokeWidth={1.3} />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-90">Haddad · CMS</div>
              <h1 className="font-display text-2xl font-bold">لوحة التحكم الشاملة</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/admin-stats" className="rounded-full border border-[var(--cream)]/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[var(--cream)]/10">الإحصائيات</Link>
            <Link to="/" className="rounded-full border border-[var(--cream)]/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[var(--cream)]/10">الموقع</Link>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em]">
              <LogOut className="size-3.5" /> خروج
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Tabs */}
        <nav className="mb-8 flex flex-wrap gap-2 border-b border-[var(--cream)]/10 pb-3">
          {TABS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-bold transition-all ${
                tab === key
                  ? "bg-[var(--cinema)] text-[var(--cream)]"
                  : "border border-[var(--cream)]/15 text-[var(--cream)]/70 hover:border-[var(--cinema)] hover:text-[var(--cream)]"
              }`}
            >
              <Icon className="size-3.5" /> {label}
            </button>
          ))}
        </nav>

        {tab === "general" && <SettingsForm sectionKey="brand" title="الهوية والعلامة" />}
        {tab === "hero" && <SettingsForm sectionKey="hero" title="قسم الهيرو الرئيسي" />}
        {tab === "about" && <SettingsForm sectionKey="about" title="صفحة حول" />}
        {tab === "stats" && <SettingsForm sectionKey="stats" title="أرقام الإنجازات (الصفحة الرئيسية)" />}
        {tab === "contact" && <ContactTab />}
        {tab === "services" && <ServicesTab />}
        {tab === "works" && <WorksTab />}
        {tab === "testimonials" && <TestimonialsTab />}
        {tab === "clients" && <ClientsTab />}
        {tab === "password" && <ChangePassword />}
      </div>
    </div>
  );
}

/* ============================================================
   Generic settings form (brand, hero, about)
   ============================================================ */
function SettingsForm({ sectionKey, title }: { sectionKey: keyof AllSettings; title: string }) {
  const { settings, loading, save } = useSettings(true);
  const [draft, setDraft] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (!loading) setDraft(settings[sectionKey]);
  }, [loading, settings, sectionKey]);

  if (loading || !draft) return <Loading />;

  const update = (k: string, v: any) => setDraft({ ...draft, [k]: v });

  const handleSave = async () => {
    setSaving(true);
    try {
      await save(sectionKey, draft);
      toast.success("تم الحفظ بنجاح");
    } catch (e: any) {
      toast.error("حدث خطأ أثناء الحفظ: " + (e.message || "غير معروف"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Section title={title} onSave={handleSave} saving={saving} ok={ok}>
      <div className="grid gap-4 md:grid-cols-2">
        {Object.keys(draft).map((field) => {
          if (field === "strip_images") {
            return <StripImagesField key={field} value={draft[field] || []} onChange={(v) => update(field, v)} />;
          }
          const isUrl = field.endsWith("_url");
          const isLong = field.startsWith("body") || field.startsWith("subtitle");
          if (isUrl) {
            const isPdf = field === "cv_url" || field.endsWith("_pdf_url");
            return (
              <div key={field} className="md:col-span-2">
                <MediaUploader
                  label={labelize(field)}
                  value={draft[field] || ""}
                  onChange={(v) => update(field, v)}
                  accept={isPdf ? "application/pdf,.pdf" : "image/*"}
                />
              </div>
            );
          }
          return (
            <Field key={field} label={labelize(field)} full={isLong}>
              {isLong ? (
                <textarea rows={4} value={draft[field] || ""} onChange={(e) => update(field, e.target.value)} className={inputCls} />
              ) : (
                <input value={draft[field] || ""} onChange={(e) => update(field, e.target.value)} className={inputCls} dir={field.endsWith("_en") ? "ltr" : "rtl"} />
              )}
            </Field>
          );
        })}
      </div>
    </Section>
  );
}

function StripImagesField({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="md:col-span-2">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        صور الشريط السينمائي (3 صور)
      </span>
      <div className="grid gap-3 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <MediaUploader
            key={i}
            label={`صورة ${i + 1}`}
            value={value[i] || ""}
            onChange={(v) => {
              const next = [...value]; next[i] = v; onChange(next);
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Contact tab (uses both contact + footer)
   ============================================================ */
function ContactTab() {
  return (
    <div className="space-y-8">
      <SettingsForm sectionKey="contact" title="معلومات التواصل والروابط الاجتماعية" />
      <SettingsForm sectionKey="footer" title="تذييل الموقع (Footer)" />
    </div>
  );
}

/* ============================================================
   CRUD tabs: services, works, testimonials, clients
   ============================================================ */
type CrudConfig = {
  table: "services" | "works" | "testimonials" | "clients";
  title: string;
  fields: { key: string; label: string; type: "text" | "textarea" | "media" | "number" | "bool" | "select"; options?: string[]; dir?: "ltr" | "rtl" }[];
  display: (r: any) => { title: string; sub?: string; image?: string; tag?: string };
};

function ServicesTab() {
  return (
    <CrudList
      cfg={{
        table: "services",
        title: "الخدمات",
        fields: [
          { key: "title", label: "العنوان (عربي)", type: "text", dir: "rtl" },
          { key: "title_en", label: "Title (EN)", type: "text", dir: "ltr" },
          { key: "icon", label: "الأيقونة (Lucide name)", type: "select", options: ["Film", "Camera", "Palette", "Video", "Sparkles", "Aperture", "Briefcase"] },
          { key: "sort_order", label: "الترتيب", type: "number" },
          { key: "description", label: "الوصف (عربي)", type: "textarea", dir: "rtl" },
          { key: "description_en", label: "Description (EN)", type: "textarea", dir: "ltr" },
          { key: "published", label: "منشور", type: "bool" },
        ],
        display: (r) => ({ title: r.title, sub: r.description, tag: r.icon }),
      }}
    />
  );
}

function WorksTab() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);
  const [original, setOriginal] = useState<any | null>(null);
  const [eqList, setEqList] = useState<any[]>([]);
  const [eqDraft, setEqDraft] = useState({ id: "", name: "", image_url: "" });

  const [allEquipment, setAllEquipment] = useState<{name: string, image_url: string}[]>([]);

  const FIELDS = [
    { key: "title", label: "العنوان (عربي)", type: "text", dir: "rtl" },
    { key: "title_en", label: "Title (EN)", type: "text", dir: "ltr" },
    { key: "category", label: "الفئة", type: "select", options: ["films", "ads", "photo"] },
    { key: "image_url", label: "صورة الغلاف", type: "media" },
    { key: "video_url", label: "رابط الفيديو (YouTube/Vimeo)", type: "text", dir: "ltr" },
    { key: "external_url", label: "رابط خارجي", type: "text", dir: "ltr" },
    { key: "sort_order", label: "الترتيب", type: "number" },
    { key: "description", label: "الرسالة / النص الأدبي (عربي) — يظهر عند النقر على الصورة", type: "textarea", dir: "rtl" },
    { key: "description_en", label: "Literary text (EN) — shown on image click", type: "textarea", dir: "ltr" },
    { key: "published", label: "منشور", type: "bool" },
  ] as const;

  const loadAllEquipment = async () => {
    const { data } = await supabase.from("work_equipment").select("name, image_url");
    if (data) {
      const unique = Array.from(new Map(data.map(item => [item.name.toLowerCase().trim(), item])).values());
      setAllEquipment(unique);
    }
  };

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("works").select("*").order("sort_order").order("created_at", { ascending: false });
    setRows(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); loadAllEquipment(); }, []);

  const loadEquipment = async (workId: string) => {
    const { data } = await supabase.from("work_equipment").select("*").eq("work_id", workId);
    setEqList(data ?? []);
  };

  const openEdit = (r: any) => {
    setEditing(r);
    setOriginal(r);
    setEqDraft({ id: "", name: "", image_url: "" });
    if (r.id) loadEquipment(r.id);
    else setEqList([]);
  };

  const closeEdit = () => {
    if (JSON.stringify(editing) !== JSON.stringify(original)) {
      if (!confirm("هل أنت متأكد أنك تريد الإغلاق بدون حفظ؟ ستفقد جميع البيانات التي أدخلتها.")) return;
    }
    setEditing(null);
  };

  const addEquipment = async () => {
    if (!eqDraft.name.trim() || !eqDraft.image_url.trim()) {
      toast.error("يرجى ملء اسم المعدة ورابط الصورة");
      return;
    }
    
    if (!editing.id) {
      if (eqDraft.id) {
        setEqList(eqList.map(e => e.id === eqDraft.id ? { ...e, name: eqDraft.name.trim(), image_url: eqDraft.image_url.trim() } : e));
        toast.success("تم تعديل المعدة");
      } else {
        setEqList([...eqList, { id: `draft_${Date.now()}`, name: eqDraft.name.trim(), image_url: eqDraft.image_url.trim() }]);
        toast.success("تمت إضافة المعدة");
      }
      setEqDraft({ id: "", name: "", image_url: "" });
      loadAllEquipment();
      return;
    }

    if (eqDraft.id) {
      const { error } = await supabase.from("work_equipment").update({
        name: eqDraft.name.trim(),
        image_url: eqDraft.image_url.trim(),
      }).eq("id", eqDraft.id);
      if (error) { toast.error("خطأ: " + error.message); return; }
      toast.success("تم التعديل");
    } else {
      const { error } = await supabase.from("work_equipment").insert({
        work_id: editing.id,
        name: eqDraft.name.trim(),
        image_url: eqDraft.image_url.trim(),
      });
      if (error) { toast.error("خطأ: " + error.message); return; }
      toast.success("تمت إضافة المعدة");
    }
    
    setEqDraft({ id: "", name: "", image_url: "" });
    loadEquipment(editing.id);
    loadAllEquipment();
  };

  const removeEquipment = async (eqId: string) => {
    if (!confirm("حذف هذه المعدة؟")) return;
    
    if (!editing.id || eqId.startsWith("draft_")) {
      setEqList(eqList.filter(e => e.id !== eqId));
      if (eqDraft.id === eqId) setEqDraft({ id: "", name: "", image_url: "" });
      toast.success("تم الحذف");
      return;
    }

    await supabase.from("work_equipment").delete().eq("id", eqId);
    if (eqDraft.id === eqId) setEqDraft({ id: "", name: "", image_url: "" });
    toast.success("تم الحذف");
    loadEquipment(editing.id);
  };

  const editEquipment = (eq: any) => {
    setEqDraft({ id: eq.id, name: eq.name, image_url: eq.image_url });
  };

  const save = async () => {
    if (!editing) return;
    if (!editing.title?.trim() || !editing.image_url?.trim() || !editing.category?.trim()) {
      toast.error("يرجى ملء العنوان وصورة الغلاف والفئة");
      return;
    }
    const payload = { ...editing };
    FIELDS.forEach((f) => {
      if (f.type === "number") payload[f.key] = Number(payload[f.key] || 0);
      else if (payload[f.key] === "" && f.key !== "title" && f.key !== "image_url" && f.key !== "category") payload[f.key] = null;
    });
    try {
      if (editing.id) {
        const { error } = await supabase.from("works").update(payload).eq("id", editing.id);
        if (error) throw error;
        toast.success("تم التحديث");
      } else {
        delete payload.id;
        const { error, data } = await supabase.from("works").insert(payload).select("id").single();
        if (error) throw error;
        if (data && eqList.length > 0) {
          const toInsert = eqList.map(e => ({ work_id: data.id, name: e.name, image_url: e.image_url }));
          await supabase.from("work_equipment").insert(toInsert);
        }
        toast.success("تمت الإضافة");
        if (data) setEditing({ ...editing, id: data.id });
      }
      setEditing(null);
      load();
    } catch (e: any) {
      toast.error("خطأ: " + (e?.message || "غير معروف"));
    }
  };

  const remove = async (id: string) => {
    if (!confirm("حذف هذا العمل؟")) return;
    const { error } = await supabase.from("works").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("تم الحذف");
    load();
  };

  const empty = () => ({ title: "", title_en: "", category: "films", image_url: "", video_url: "", external_url: "", sort_order: 0, description: "", description_en: "", published: true });

  if (loading) return <Loading />;

  return (
    <Section
      title={`الأعمال (أفلام / إعلانات / صور) (${rows.length})`}
      action={
        <button onClick={() => openEdit(empty())} className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)] hover:scale-[1.02]">
          <Plus className="size-4" /> جديد
        </button>
      }
    >
      {rows.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[var(--cream)]/20 p-12 text-center text-sm text-muted-foreground">لا توجد عناصر بعد.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <article key={r.id} className="overflow-hidden rounded-sm border border-[var(--cream)]/10 bg-[var(--surface)]">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--ink)]">
                <img src={r.image_url} alt="" className="size-full object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--cinema)]">{r.category}</span>
                  {!r.published && <span className="text-[10px] uppercase text-muted-foreground">مسودة</span>}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[var(--cream)]">{r.title}</h3>
                {r.description && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description}</p>}
                <div className="mt-4 flex gap-2">
                  <button onClick={() => openEdit(r)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[var(--ink)] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[var(--cream)] hover:bg-[var(--cinema)]">
                    <Pencil className="size-3" /> تعديل
                  </button>
                  <button onClick={() => remove(r.id)} className="grid size-9 place-items-center rounded-sm border border-[var(--cream)]/20 text-[var(--cream)] hover:bg-destructive">
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-6" onClick={closeEdit}>
          <div dir="rtl" className="my-8 w-full max-w-2xl overflow-hidden rounded-sm border border-[var(--cream)]/10 bg-[var(--surface)]" onClick={(e) => e.stopPropagation()}>
            <header className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: "var(--cinema)" }}>
              <h3 className="font-display text-xl font-bold text-[var(--cream)]">{editing.id ? "تعديل العمل" : "عمل جديد"}</h3>
              <button onClick={closeEdit} className="text-[var(--cream)]"><X className="size-5" /></button>
            </header>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              {FIELDS.map((f) => {
                const full = f.type === "textarea" || f.type === "media";
                return (
                  <div key={f.key} className={full ? "md:col-span-2" : ""}>
                    {f.type === "media" ? (
                      <MediaUploader label={f.label} value={editing[f.key] || ""} onChange={(v: string) => setEditing({ ...editing, [f.key]: v })} />
                    ) : f.type === "bool" ? (
                      <label className="flex items-center gap-2 text-sm text-[var(--cream)]">
                        <input type="checkbox" checked={!!editing[f.key]} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.checked })} />
                        {f.label}
                      </label>
                    ) : (
                      <Field label={f.label}>
                        {f.type === "textarea" ? (
                          <textarea rows={4} value={editing[f.key] ?? ""} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className={inputCls} dir={f.dir} />
                        ) : f.type === "select" ? (
                          <select value={editing[f.key] ?? ""} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className={inputCls}>
                            {f.options?.map((o: string) => <option key={o} value={o}>{o}</option>)}
                          </select>
                        ) : (
                          <input type={f.type === "number" ? "number" : "text"} value={editing[f.key] ?? ""} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className={inputCls} dir={"dir" in f ? f.dir : undefined} />
                        )}
                      </Field>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ===== Equipment Section ===== */}
            <div className="border-t border-[var(--cream)]/10 px-6 py-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Camera className="size-4 text-[var(--cinema)]" />
                  <h4 className="text-sm font-bold text-[var(--cream)]">المعدات المستخدمة</h4>
                  <span className="text-[10px] text-muted-foreground">({eqList.length})</span>
                </div>
                {eqDraft.id && (
                  <button onClick={() => setEqDraft({ id: "", name: "", image_url: "" })} className="text-[10px] uppercase text-[var(--cream)]/60 hover:text-[var(--cream)]">
                    إلغاء التعديل
                  </button>
                )}
              </div>

              {eqList.length > 0 && (
                <div className="grid gap-3 mb-4 grid-cols-2 md:grid-cols-3">
                  {eqList.map((eq) => (
                    <div key={eq.id} className={`group relative flex items-center gap-3 rounded-sm border bg-[var(--ink)] p-2 transition-colors ${eqDraft.id === eq.id ? 'border-[var(--cinema)]' : 'border-[var(--cream)]/10'}`}>
                      <div className="size-10 shrink-0 overflow-hidden rounded-sm bg-white/10 p-1">
                        <img src={eq.image_url} alt="" className="size-full object-contain" />
                      </div>
                      <span className="text-[11px] text-[var(--cream)] truncate flex-1">{eq.name}</span>
                      <div className="flex flex-col shrink-0">
                        <button onClick={() => editEquipment(eq)} className="grid size-5 place-items-center rounded-full text-[var(--cream)]/40 hover:bg-[var(--cinema)] hover:text-white mb-0.5">
                          <Pencil className="size-2.5" />
                        </button>
                        <button onClick={() => removeEquipment(eq.id)} className="grid size-5 place-items-center rounded-full text-[var(--cream)]/40 hover:bg-destructive hover:text-white">
                          <Trash2 className="size-2.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-3 items-end bg-[var(--ink)]/50 p-4 border border-[var(--cream)]/5 rounded-sm">
                <div className="w-full">
                  <Field label="اسم المعدة">
                    <input 
                      type="text" 
                      list="eq-list"
                      value={eqDraft.name} 
                      onChange={(e) => {
                        const name = e.target.value;
                        const match = allEquipment.find(eq => eq.name.toLowerCase() === name.toLowerCase());
                        if (match && !eqDraft.id && !eqDraft.image_url) {
                          setEqDraft({ ...eqDraft, name, image_url: match.image_url });
                        } else {
                          setEqDraft({ ...eqDraft, name });
                        }
                      }} 
                      className={inputCls} 
                      dir="ltr" 
                      placeholder="Nikon Z R" 
                      autoComplete="off"
                    />
                    <datalist id="eq-list">
                      {allEquipment.map(eq => <option key={eq.name} value={eq.name} />)}
                    </datalist>
                  </Field>
                </div>
                <div className="w-full">
                  <MediaUploader label="صورة المعدة" value={eqDraft.image_url} onChange={(v: string) => setEqDraft({ ...eqDraft, image_url: v })} />
                </div>
                <button onClick={addEquipment} className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--cinema)] px-5 py-2.5 text-xs font-bold uppercase text-[var(--cream)] hover:scale-[1.02]">
                  {eqDraft.id ? <Save className="size-4" /> : <Plus className="size-4" />}
                  {eqDraft.id ? "حفظ التعديل" : "إضافة معدة"}
                </button>
              </div>
            </div>

            <footer className="flex items-center justify-end gap-2 border-t border-[var(--cream)]/10 px-6 py-4">
              <button onClick={closeEdit} className="rounded-full border border-[var(--cream)]/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)]">إلغاء</button>
              <button onClick={save} className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)]">
                <Save className="size-3.5" /> حفظ
              </button>
            </footer>
          </div>
        </div>
      )}
    </Section>
  );
}

function TestimonialsTab() {
  return (
    <CrudList
      cfg={{
        table: "testimonials",
        title: "آراء العملاء",
        fields: [
          { key: "name", label: "الاسم", type: "text", dir: "rtl" },
          { key: "role", label: "المسمى / الشركة", type: "text", dir: "rtl" },
          { key: "avatar_url", label: "الصورة", type: "media" },
          { key: "quote", label: "الاقتباس (عربي)", type: "textarea", dir: "rtl" },
          { key: "quote_en", label: "Quote (EN)", type: "textarea", dir: "ltr" },
          { key: "sort_order", label: "الترتيب", type: "number" },
          { key: "published", label: "منشور", type: "bool" },
        ],
        display: (r) => ({ title: r.name, sub: r.quote, image: r.avatar_url, tag: r.role }),
      }}
    />
  );
}

const CLIENT_FIELDS: CrudConfig["fields"] = [
  { key: "name", label: "الاسم", type: "text", dir: "rtl" },
  { key: "logo_url", label: "الشعار", type: "media" },
  { key: "url", label: "الموقع الإلكتروني", type: "text", dir: "ltr" },
  { key: "sort_order", label: "الترتيب", type: "number" },
  { key: "published", label: "منشور", type: "bool" },
];

function ClientsTab() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [editing, setEditing] = useState<any | null>(null);
  const [original, setOriginal] = useState<any | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const openEdit = (r: any) => {
    setEditing(r);
    setOriginal(r);
  };

  const closeEdit = () => {
    if (JSON.stringify(editing) !== JSON.stringify(original)) {
      if (!confirm("هل أنت متأكد أنك تريد الإغلاق بدون حفظ؟ ستفقد التعديلات.")) return;
    }
    setEditing(null);
  };

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("clients").select("*").order("sort_order").order("name");
    setRows(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const visible = rows.filter((r) => {
    const term = q.trim().toLowerCase();
    const matchQ = !term || (r.name ?? "").toLowerCase().includes(term) || (r.url ?? "").toLowerCase().includes(term);
    const matchF = filter === "all" || (filter === "published" ? r.published : !r.published);
    return matchQ && matchF;
  });

  const togglePublish = async (r: any) => {
    setBusy(r.id);
    const { error } = await supabase.from("clients").update({ published: !r.published }).eq("id", r.id);
    setBusy(null);
    if (error) { toast.error("تعذّر التحديث: " + error.message); return; }
    setRows((p) => p.map((x) => (x.id === r.id ? { ...x, published: !r.published } : x)));
  };

  const remove = async (r: any) => {
    if (!confirm(`حذف "${r.name}"؟`)) return;
    const { error } = await supabase.from("clients").delete().eq("id", r.id);
    if (error) { toast.error("تعذّر الحذف: " + error.message); return; }
    toast.success("تم الحذف");
    setRows((p) => p.filter((x) => x.id !== r.id));
  };

  const save = async () => {
    if (!editing) return;
    if (!String(editing.name ?? "").trim()) { toast.error("الحقل مطلوب: الاسم"); return; }
    if (!String(editing.logo_url ?? "").trim()) { toast.error("الحقل مطلوب: الشعار"); return; }
    const payload: any = {
      name: editing.name,
      logo_url: editing.logo_url,
      url: editing.url ? editing.url : null,
      sort_order: Number(editing.sort_order || 0),
      published: !!editing.published,
    };
    try {
      if (editing.id) {
        const { error } = await supabase.from("clients").update(payload).eq("id", editing.id);
        if (error) throw error;
        toast.success("تم التحديث");
      } else {
        const { error } = await supabase.from("clients").insert(payload);
        if (error) throw error;
        toast.success("تمت الإضافة");
      }
      setEditing(null);
      load();
    } catch (e: any) {
      toast.error("حدث خطأ أثناء الحفظ: " + (e?.message || "غير معروف"));
    }
  };

  if (loading) return <Loading />;

  const chip = (key: typeof filter, label: string, n: number) => (
    <button
      key={key}
      onClick={() => setFilter(key)}
      className={`rounded-full px-4 py-1.5 text-[11px] font-bold tracking-wider transition ${
        filter === key
          ? "bg-[var(--cinema)] text-[var(--cream)]"
          : "border border-[var(--cream)]/20 text-muted-foreground hover:text-[var(--cream)]"
      }`}
    >
      {label} ({n})
    </button>
  );

  return (
    <Section
      title={`العملاء والشركاء (${rows.length})`}
      action={
        <button
          onClick={() => openEdit({ name: "", logo_url: "", url: "", sort_order: rows.length, published: true })}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)] hover:scale-[1.02]"
        >
          <Plus className="size-4" /> جديد
        </button>
      }
    >
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث بالاسم أو الرابط..."
            dir="rtl"
            className="w-full rounded-full border border-[var(--cream)]/15 bg-[var(--ink)] py-2.5 pr-10 pl-4 text-sm text-[var(--cream)] outline-none focus:border-[var(--cinema)]"
          />
        </div>
        {chip("all", "الكل", rows.length)}
        {chip("published", "منشور", rows.filter((r) => r.published).length)}
        {chip("draft", "مسودة", rows.filter((r) => !r.published).length)}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[var(--cream)]/20 p-12 text-center text-sm text-muted-foreground">
          {rows.length === 0 ? "لا يوجد عملاء بعد." : "لا نتائج مطابقة للبحث."}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {visible.map((r) => (
            <article
              key={r.id}
              className={`group relative overflow-hidden rounded-sm border bg-[var(--surface)] transition ${
                r.published ? "border-[var(--cream)]/10" : "border-dashed border-[var(--cream)]/25 opacity-60"
              }`}
            >
              <div className="grid aspect-[3/2] place-items-center bg-[var(--ink)] p-3">
                <img src={r.logo_url} alt={r.name} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
              </div>

              <div className="flex items-center justify-between gap-1 px-2.5 py-2">
                <span className="truncate text-xs font-bold text-[var(--cream)]" title={r.name}>{r.name}</span>
                <span className="shrink-0 text-[10px] text-muted-foreground">#{r.sort_order}</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-1 bg-[var(--ink)]/95 p-2 transition-transform duration-200 group-hover:translate-y-0 group-focus-within:translate-y-0">
                <button onClick={() => openEdit(r)} title="تعديل" className="grid size-8 place-items-center rounded-sm text-[var(--cream)] hover:bg-[var(--cinema)]">
                  <Pencil className="size-3.5" />
                </button>
                <button onClick={() => togglePublish(r)} title={r.published ? "إخفاء" : "نشر"} className="grid size-8 place-items-center rounded-sm text-[var(--cream)] hover:bg-[var(--cinema)]">
                  {busy === r.id ? <Loader2 className="size-3.5 animate-spin" /> : r.published ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                </button>
                {r.url && (
                  <a href={r.url} target="_blank" rel="noreferrer" title="فتح الموقع" className="grid size-8 place-items-center rounded-sm text-[var(--cream)] hover:bg-[var(--cinema)]">
                    <ExternalLink className="size-3.5" />
                  </a>
                )}
                <button onClick={() => remove(r)} title="حذف" className="grid size-8 place-items-center rounded-sm text-[var(--cream)] hover:bg-destructive">
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-6" onClick={closeEdit}>
          <div dir="rtl" className="my-8 w-full max-w-xl overflow-hidden rounded-sm border border-[var(--cream)]/10 bg-[var(--surface)]" onClick={(e) => e.stopPropagation()}>
            <header className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: "var(--cinema)" }}>
              <h3 className="font-display text-xl font-bold text-[var(--cream)]">{editing.id ? "تعديل عميل" : "عميل جديد"}</h3>
              <button onClick={closeEdit} className="text-[var(--cream)]"><X className="size-5" /></button>
            </header>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              {CLIENT_FIELDS.map((f) => (
                <div key={f.key} className={f.type === "media" ? "md:col-span-2" : ""}>
                  {f.type === "media" ? (
                    <MediaUploader label={f.label} value={editing[f.key] || ""} onChange={(v) => setEditing({ ...editing, [f.key]: v })} />
                  ) : f.type === "bool" ? (
                    <label className="flex items-center gap-2 text-sm text-[var(--cream)]">
                      <input type="checkbox" checked={!!editing[f.key]} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.checked })} />
                      {f.label}
                    </label>
                  ) : (
                    <Field label={f.label}>
                      <input
                        type={f.type === "number" ? "number" : "text"}
                        value={editing[f.key] ?? ""}
                        onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                        className={inputCls}
                        dir={f.dir}
                      />
                    </Field>
                  )}
                </div>
              ))}
            </div>
            <footer className="flex items-center justify-end gap-2 border-t border-[var(--cream)]/10 px-6 py-4">
              <button onClick={closeEdit} className="rounded-full border border-[var(--cream)]/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)]">إلغاء</button>
              <button onClick={save} className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)]">
                <Save className="size-3.5" /> حفظ
              </button>
            </footer>
          </div>
        </div>
      )}
    </Section>
  );
}

function CrudList({ cfg }: { cfg: CrudConfig }) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);
  const [original, setOriginal] = useState<any | null>(null);

  const openEdit = (r: any) => {
    setEditing(r);
    setOriginal(r);
  };

  const closeEdit = () => {
    if (JSON.stringify(editing) !== JSON.stringify(original)) {
      if (!confirm("هل أنت متأكد أنك تريد الإغلاق بدون حفظ؟ ستفقد التعديلات.")) return;
    }
    setEditing(null);
  };

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from(cfg.table).select("*").order("sort_order").order("created_at", { ascending: false });
    setRows(data ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, [cfg.table]);

  // Required NOT NULL columns per table — must be filled before insert/update
  const REQUIRED: Record<string, { key: string; label: string }[]> = {
    works: [
      { key: "title", label: "العنوان" },
      { key: "image_url", label: "صورة الغلاف" },
      { key: "category", label: "الفئة" },
    ],
    services: [
      { key: "title", label: "العنوان" },
      { key: "icon", label: "الأيقونة" },
    ],
    testimonials: [
      { key: "name", label: "الاسم" },
      { key: "quote", label: "الاقتباس" },
    ],
    clients: [
      { key: "name", label: "الاسم" },
      { key: "logo_url", label: "الشعار" },
    ],
  };

  const empty = () => {
    const e: any = { published: true, sort_order: 0 };
    cfg.fields.forEach((f) => {
      if (f.key in e) return;
      if (f.type === "bool") e[f.key] = true;
      else if (f.type === "number") e[f.key] = 0;
      else if (f.type === "select") e[f.key] = f.options?.[0] ?? "";
      else e[f.key] = "";
    });
    return e;
  };

  const save = async () => {
    if (!editing) return;

    // Validate required fields first
    const required = REQUIRED[cfg.table] ?? [];
    for (const r of required) {
      const v = editing[r.key];
      if (v === undefined || v === null || String(v).trim() === "") {
        toast.error(`الحقل مطلوب: ${r.label}`);
        return;
      }
    }

    const payload: any = { ...editing };
    const requiredKeys = new Set(required.map((r) => r.key));
    cfg.fields.forEach((f) => {
      if (f.type === "number") {
        payload[f.key] = Number(payload[f.key] || 0);
      } else if (payload[f.key] === "" && !requiredKeys.has(f.key)) {
        payload[f.key] = null;
      }
    });

    try {
      if (editing.id) {
        const { error } = await supabase.from(cfg.table).update(payload).eq("id", editing.id);
        if (error) throw error;
        toast.success("تم التحديث بنجاح");
      } else {
        delete payload.id;
        const { error } = await supabase.from(cfg.table).insert(payload);
        if (error) throw error;
        toast.success("تمت الإضافة بنجاح");
      }
      setEditing(null);
      load();
    } catch (e: any) {
      console.error("Save error:", e);
      toast.error("حدث خطأ أثناء الحفظ: " + (e?.message || "غير معروف"));
    }
  };

  const remove = async (id: string) => {
    if (!confirm("حذف هذا العنصر؟")) return;
    const { error } = await supabase.from(cfg.table).delete().eq("id", id);
    if (error) {
      toast.error("حدث خطأ أثناء الحذف: " + error.message);
      return;
    }
    toast.success("تم الحذف بنجاح");
    load();
  };

  if (loading) return <Loading />;

  return (
    <Section
      title={`${cfg.title} (${rows.length})`}
      action={
        <button onClick={() => openEdit(empty())} className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)] hover:scale-[1.02]">
          <Plus className="size-4" /> جديد
        </button>
      }
    >
      {rows.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[var(--cream)]/20 p-12 text-center text-sm text-muted-foreground">
          لا توجد عناصر بعد.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => {
            const d = cfg.display(r);
            return (
              <article key={r.id} className="overflow-hidden rounded-sm border border-[var(--cream)]/10 bg-[var(--surface)]">
                {d.image && (
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--ink)]">
                    <img src={d.image} alt="" className="size-full object-cover" />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    {d.tag && <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--cinema)]">{d.tag}</span>}
                    {!r.published && <span className="text-[10px] uppercase text-muted-foreground">مسودة</span>}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[var(--cream)]">{d.title}</h3>
                  {d.sub && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{d.sub}</p>}
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => openEdit(r)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[var(--ink)] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[var(--cream)] hover:bg-[var(--cinema)]">
                      <Pencil className="size-3" /> تعديل
                    </button>
                    <button onClick={() => remove(r.id)} className="grid size-9 place-items-center rounded-sm border border-[var(--cream)]/20 text-[var(--cream)] hover:bg-destructive">
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-6" onClick={closeEdit}>
          <div dir="rtl" className="my-8 w-full max-w-2xl overflow-hidden rounded-sm border border-[var(--cream)]/10 bg-[var(--surface)]" onClick={(e) => e.stopPropagation()}>
            <header className="flex items-center justify-between px-6 py-4" style={{ backgroundColor: "var(--cinema)" }}>
              <h3 className="font-display text-xl font-bold text-[var(--cream)]">{editing.id ? "تعديل" : "جديد"}</h3>
              <button onClick={closeEdit} className="text-[var(--cream)]"><X className="size-5" /></button>
            </header>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              {cfg.fields.map((f) => {
                const full = f.type === "textarea" || f.type === "media";
                return (
                  <div key={f.key} className={full ? "md:col-span-2" : ""}>
                    {f.type === "media" ? (
                      <MediaUploader label={f.label} value={editing[f.key] || ""} onChange={(v) => setEditing({ ...editing, [f.key]: v })} />
                    ) : f.type === "bool" ? (
                      <label className="flex items-center gap-2 text-sm text-[var(--cream)]">
                        <input type="checkbox" checked={!!editing[f.key]} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.checked })} />
                        {f.label}
                      </label>
                    ) : (
                      <Field label={f.label}>
                        {f.type === "textarea" ? (
                          <textarea rows={4} value={editing[f.key] ?? ""} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className={inputCls} dir={f.dir} />
                        ) : f.type === "select" ? (
                          <select value={editing[f.key] ?? ""} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className={inputCls}>
                            {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                          </select>
                        ) : (
                          <input type={f.type === "number" ? "number" : "text"} value={editing[f.key] ?? ""} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className={inputCls} dir={f.dir} />
                        )}
                      </Field>
                    )}
                  </div>
                );
              })}
            </div>
            <footer className="flex items-center justify-end gap-2 border-t border-[var(--cream)]/10 px-6 py-4">
              <button onClick={closeEdit} className="rounded-full border border-[var(--cream)]/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)]">إلغاء</button>
              <button onClick={save} className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)]">
                <Save className="size-3.5" /> حفظ
              </button>
            </footer>
          </div>
        </div>
      )}
    </Section>
  );
}

/* ============================================================
   UI helpers
   ============================================================ */
function Section({
  title, children, action, onSave, saving, ok,
}: {
  title: string; children: React.ReactNode;
  action?: React.ReactNode;
  onSave?: () => void; saving?: boolean; ok?: boolean;
}) {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-[var(--cream)] md:text-3xl">{title}</h2>
        <div className="flex items-center gap-3">
          {ok && <span className="text-xs text-emerald-400">✓ تم الحفظ</span>}
          {action}
          {onSave && (
            <button onClick={onSave} disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--cream)] hover:scale-[1.02] disabled:opacity-50">
              {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
              حفظ التغييرات
            </button>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Loading() {
  return (
    <div className="grid place-items-center py-20 text-[var(--cream)]/60">
      <Loader2 className="size-6 animate-spin" />
    </div>
  );
}

const inputCls =
  "w-full rounded-sm border border-[var(--cream)]/20 bg-[var(--ink)] px-3 py-2 text-sm text-[var(--cream)] outline-none focus:border-[var(--cinema)]";

function labelize(key: string) {
  const map: Record<string, string> = {
    name_ar: "الاسم (عربي)", name_en: "Name (EN)",
    tagline_ar: "الشعار (عربي)", tagline_en: "Tagline (EN)",
    logo_url: "اللوجو",
    eyebrow_ar: "النص العلوي (عربي)", eyebrow_en: "Eyebrow (EN)",
    title_ar: "العنوان (عربي)", title_en: "Title (EN)",
    subtitle_ar: "العنوان الفرعي (عربي)", subtitle_en: "Subtitle (EN)",
    big_a_ar: "جملة بارزة - الجزء الأول (عربي) مثل: نلتقط", big_a_en: "Big statement — line 1 (EN)",
    big_b_ar: "جملة بارزة - الجزء الثاني (عربي) مثل: __الاستثنائي", big_b_en: "Big statement — line 2 (EN)",
    portrait_url: "الصورة الشخصية في الهيرو",
    body_ar: "النص (عربي)", body_en: "Body (EN)",
    email: "البريد الإلكتروني", phone: "الهاتف",
    city_ar: "المدينة (عربي)", city_en: "City (EN)",
    instagram: "Instagram", youtube: "YouTube", vimeo: "Vimeo", linkedin: "LinkedIn", facebook: "Facebook",
    copyright_ar: "حقوق النشر (عربي)", copyright_en: "Copyright (EN)",
    blurb_ar: "نص الفوتر (عربي)", blurb_en: "Footer text (EN)",
    blurb2_ar: "نص الفوتر الثاني (عربي)", blurb2_en: "Footer text 2 (EN)",
    title2_ar: "العنوان الثاني (عربي)", title2_en: "Title 2 (EN)",
    body2_ar: "النص الثاني (عربي)", body2_en: "Body 2 (EN)",
    image1_url: "صورة 1 (عن أحمد)", image2_url: "صورة 2 (السينما)", image3_url: "صورة 3 (الاستوديو)",
    cv_url: "ملف السيرة الذاتية (PDF)",
    cv_title_ar: "عنوان قسم السيرة (عربي)", cv_title_en: "CV section title (EN)",
    cv_sub_ar: "وصف قسم السيرة (عربي)", cv_sub_en: "CV section subtitle (EN)",
    studio_name: "اسم الاستوديو", studio_url: "رابط الاستوديو",
    studio_desc_ar: "وصف الاستوديو (عربي)", studio_desc_en: "Studio description (EN)",
    years: "سنوات الخبرة (مثل: +12)", projects: "عدد المشاريع (مثل: +175)", clients: "عدد العملاء (مثل: +100)",
  };
  return map[key] || key;
}
