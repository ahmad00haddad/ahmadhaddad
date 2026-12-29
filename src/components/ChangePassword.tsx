import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const MIN_LENGTH = 12;
const inputCls =
  "w-full rounded-sm border border-[var(--cream)]/20 bg-transparent px-4 py-3 text-sm text-[var(--cream)] outline-none focus:border-[var(--cinema)]";

/** Sets a new admin password and signs out every other device. */
export function ChangePassword() {
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < MIN_LENGTH) {
      toast.error(`كلمة السر لازم تكون ${MIN_LENGTH} حرفاً على الأقل`);
      return;
    }
    if (password !== repeat) {
      toast.error("الكلمتان غير متطابقتين");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        toast.error(`لم تتغير كلمة السر: ${error.message}`);
        return;
      }
      setPassword("");
      setRepeat("");
      const { error: signOutError } = await supabase.auth.signOut({ scope: "others" });
      if (signOutError) toast.warning("تغيّرت كلمة السر، لكن لم يتم إخراج الأجهزة الأخرى");
      else toast.success("تغيّرت كلمة السر وتم إخراج كل الأجهزة الأخرى");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-md space-y-4 rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-6 text-[var(--cream)]"
    >
      <h2 className="text-lg font-bold">تغيير كلمة السر</h2>
      <label className="block space-y-2 text-xs">
        <span>كلمة السر الجديدة ({MIN_LENGTH} حرفاً على الأقل)</span>
        <input
          type="password"
          autoComplete="new-password"
          dir="ltr"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls}
        />
      </label>
      <label className="block space-y-2 text-xs">
        <span>أعد كتابتها</span>
        <input
          type="password"
          autoComplete="new-password"
          dir="ltr"
          required
          value={repeat}
          onChange={(e) => setRepeat(e.target.value)}
          className={inputCls}
        />
      </label>
      <button
        type="submit"
        disabled={saving}
        className="elastic-press rounded-full bg-[var(--cinema)] px-6 py-3 text-sm font-bold disabled:opacity-60"
      >
        {saving ? "جاري الحفظ..." : "حفظ كلمة السر"}
      </button>
    </form>
  );
}
