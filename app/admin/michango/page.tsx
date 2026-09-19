"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Lock, Plus, Pencil, Trash2, LogOut, Loader2 } from "lucide-react";
import type { Contribution } from "@/types/contributions";

type FormState = {
  title: string;
  description: string;
  amount: string;
  accountName: string;
  accountNumber: string;
  paymentMethod: string;
  deadline: string;
  active: boolean;
};

const EMPTY_FORM: FormState = {
  title: "",
  description: "",
  amount: "",
  accountName: "",
  accountNumber: "",
  paymentMethod: "",
  deadline: "",
  active: true,
};

const STORAGE_KEY = "malampaka_admin_secret";

// ----------------------------------------------------------------------------
// A lightweight, password-gated admin panel — not a full user-account
// system. Anyone with the ADMIN_SECRET (set in Vercel env vars) can manage
// contributions from here. That secret is only ever kept in this browser's
// sessionStorage (cleared when the tab closes) and sent as a Bearer token
// to /api/michango — appropriate for a small school site, but it means
// whoever holds the password has full edit access, so keep it to trusted
// staff only.
// ----------------------------------------------------------------------------
export default function AdminMichangoPage() {
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [list, setList] = useState<Contribution[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? sessionStorage.getItem(STORAGE_KEY) : null;
    if (saved) {
      setSecret(saved);
      void load(saved);
    } else {
      setChecking(false);
    }
  }, []);

  async function load(s: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/michango", { headers: { Authorization: `Bearer ${s}` } });
      if (!res.ok) throw new Error("Password si sahihi, au hitilafu ya mtandao.");
      const data = (await res.json()) as { contributions: Contribution[] };
      setList(data.contributions);
      setAuthed(true);
      sessionStorage.setItem(STORAGE_KEY, s);
    } catch (e) {
      setError((e as Error).message);
      setAuthed(false);
      sessionStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
      setChecking(false);
    }
  }

  function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    void load(secret);
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setAuthed(false);
    setSecret("");
    setList([]);
    setForm(EMPTY_FORM);
    setEditingId(null);
  }

  function startEdit(c: Contribution) {
    setEditingId(c.id);
    setForm({
      title: c.title,
      description: c.description,
      amount: c.amount,
      accountName: c.accountName,
      accountNumber: c.accountNumber,
      paymentMethod: c.paymentMethod,
      deadline: c.deadline,
      active: c.active,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function submitForm(e: FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.accountNumber.trim()) {
      setError("Jina la mchango na namba ya akaunti vinahitajika.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const url = editingId ? `/api/michango/${editingId}` : "/api/michango";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Imeshindwa kuhifadhi. Jaribu tena.");
      setForm(EMPTY_FORM);
      setEditingId(null);
      await load(secret);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Una uhakika unataka kufuta mchango huu? Hatua hii haiwezi kurudishwa.")) return;
    try {
      const res = await fetch(`/api/michango/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${secret}` },
      });
      if (!res.ok) throw new Error("Imeshindwa kufuta.");
      await load(secret);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function toggleActive(c: Contribution) {
    try {
      const res = await fetch(`/api/michango/${c.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
        body: JSON.stringify({ active: !c.active }),
      });
      if (!res.ok) throw new Error("Imeshindwa kubadilisha hali.");
      await load(secret);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist">
        <Loader2 className="animate-spin text-navy-400" size={28} />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist px-4">
        <form
          onSubmit={handleLoginSubmit}
          className="w-full max-w-sm rounded-2xl border border-navy-100 bg-white p-8 shadow-premium"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-600 text-white">
            <Lock size={20} />
          </span>
          <h1 className="mt-4 font-heading text-lg font-bold text-navy-900">Admin — Michango</h1>
          <p className="mt-1 text-sm text-slate-500">Ingiza password ya usimamizi (ADMIN_SECRET).</p>

          <input
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Password"
            autoFocus
            className="mt-5 w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy-900 outline-none focus:border-navy-600"
          />
          {error && <p className="mt-2 text-xs font-medium text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold-600 px-6 py-3 text-sm font-bold text-navy-900 disabled:opacity-60"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Ingia"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mist pb-24">
      <header className="border-b border-navy-100 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5">
          <div>
            <h1 className="font-heading text-lg font-bold text-navy-900">Usimamizi wa Michango</h1>
            <p className="text-xs text-slate-500">Ongeza, hariri au futa michango inayoonekana kwenye /michango</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-full border border-navy-200 px-4 py-2 text-xs font-semibold text-navy-700 hover:bg-navy-50"
          >
            <LogOut size={14} /> Toka
          </button>
        </div>
      </header>

      <div className="mx-auto mt-8 max-w-4xl px-5">
        {error && (
          <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
        )}

        {/* Add / edit form */}
        <form onSubmit={submitForm} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-navy-900">
            {editingId ? <Pencil size={16} /> : <Plus size={16} />}
            {editingId ? "Hariri Mchango" : "Ongeza Mchango Mpya"}
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-navy-900">Jina la Mchango *</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Mfano: Mchango wa Uzio wa Shule"
                className="mt-1.5 w-full rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-navy-900">Maelezo</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                placeholder="Maelezo mafupi ya mchango huu na unahitajika kwa nini"
                className="mt-1.5 w-full resize-none rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-navy-900">Kiasi</label>
              <input
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="Mfano: TZS 20,000"
                className="mt-1.5 w-full rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-navy-900">Mwisho wa Malipo</label>
              <input
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                placeholder="Mfano: 30 Novemba 2026"
                className="mt-1.5 w-full rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-navy-900">Njia ya Malipo</label>
              <input
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                placeholder="Mfano: NMB Bank, M-Pesa"
                className="mt-1.5 w-full rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-navy-900">Namba ya Akaunti *</label>
              <input
                value={form.accountNumber}
                onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
                placeholder="Mfano: 0123456789"
                className="mt-1.5 w-full rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-navy-900">Jina la Mmiliki wa Akaunti</label>
              <input
                value={form.accountName}
                onChange={(e) => setForm({ ...form, accountName: e.target.value })}
                placeholder="Mfano: Malampaka Secondary School"
                className="mt-1.5 w-full rounded-xl border border-navy-100 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-600"
              />
            </div>

            <label className="flex items-center gap-2 sm:col-span-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="h-4 w-4 rounded border-navy-300"
              />
              <span className="text-sm text-navy-800">Onyesha kwenye tovuti (active)</span>
            </label>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-full bg-gold-600 px-6 py-2.5 text-sm font-bold text-navy-900 disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {editingId ? "Hifadhi Mabadiliko" : "Ongeza Mchango"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-full border border-navy-200 px-6 py-2.5 text-sm font-semibold text-navy-700"
              >
                Ghairi
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="mt-8 space-y-3">
          {loading && <p className="text-sm text-slate-500">Inapakia...</p>}
          {!loading && list.length === 0 && (
            <p className="text-sm text-slate-500">Hakuna michango bado. Ongeza wa kwanza hapo juu.</p>
          )}
          {list.map((c) => (
            <div
              key={c.id}
              className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-navy-900">{c.title}</p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      c.active ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {c.active ? "Inaonekana" : "Imefichwa"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {c.accountNumber} {c.accountName && `· ${c.accountName}`} {c.amount && `· ${c.amount}`}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => toggleActive(c)}
                  className="rounded-full border border-navy-200 px-3 py-1.5 text-xs font-semibold text-navy-700 hover:bg-navy-50"
                >
                  {c.active ? "Ficha" : "Onyesha"}
                </button>
                <button
                  onClick={() => startEdit(c)}
                  className="flex items-center gap-1 rounded-full border border-navy-200 px-3 py-1.5 text-xs font-semibold text-navy-700 hover:bg-navy-50"
                >
                  <Pencil size={12} /> Hariri
                </button>
                <button
                  onClick={() => remove(c.id)}
                  className="flex items-center gap-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={12} /> Futa
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
