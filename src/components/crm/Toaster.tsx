"use client";

import { useSyncExternalStore } from "react";
import { X } from "lucide-react";

type Toast = { id: number; text: string; error?: boolean; undo?: () => void };
const NONE: Toast[] = [];
let list: Toast[] = NONE;
let nextId = 1;
const listeners = new Set<() => void>();
const set = (l: Toast[]) => { list = l; listeners.forEach((fn) => fn()); };
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const dismiss = (id: number) => set(list.filter((t) => t.id !== id));

/** Short message at the bottom of the screen; doesn't interrupt like alert() does. */
export function toast(text: string, opts: { error?: boolean; undo?: () => void } = {}) {
  const id = nextId++;
  set([...list.slice(-2), { id, text, ...opts }]);
  setTimeout(() => dismiss(id), opts.undo || opts.error ? 7000 : 3500);
}
export const toastOffline = () => toast("Couldn't reach the server — nothing was changed. Check your connection and try again.", { error: true });

export function Toaster() {
  const items = useSyncExternalStore(subscribe, () => list, () => NONE);
  return (
    <div className="pointer-events-none fixed inset-x-3 top-16 z-[60] flex flex-col items-center gap-2 lg:top-4" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`crm-pop pointer-events-auto flex max-w-md items-center gap-3 rounded-xl border px-4 py-2.5 text-sm shadow-2xl shadow-black/50 ${t.error ? "border-rose-400/40 bg-[#3a1526] text-rose-100" : "border-[var(--crm-line)] bg-[var(--crm-panel-2)]"}`}>
          <span>{t.text}</span>
          {t.undo && <button onClick={() => { t.undo!(); dismiss(t.id); }} className="font-semibold text-[#8fbcff] hover:underline">Undo</button>}
          <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-[var(--crm-ink-3)] hover:text-white"><X className="h-3.5 w-3.5" /></button>
        </div>
      ))}
    </div>
  );
}
