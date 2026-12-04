"use client";

import { useState } from "react";
import { Check, Plus, Search, X } from "lucide-react";

const W = 256, H = 320;
export type Anchor = { top: number; left: number };

/** Where to open a W×H menu next to a button, kept on screen. */
export function anchorTo(el: HTMLElement): Anchor {
  const r = el.getBoundingClientRect();
  return {
    top: r.bottom + H > window.innerHeight ? Math.max(8, r.top - H - 4) : r.bottom + 4,
    left: Math.max(8, Math.min(r.left, window.innerWidth - W - 8)),
  };
}

/** Small menu to give a lead a domain: type to search, Enter picks, or create a new one. */
export function DomainPicker({ at, name, current, domains, onPick, onClose }: { at: Anchor; name: string; current: string; domains: string[]; onPick: (d: string) => void; onClose: () => void }) {
  const [text, setText] = useState("");
  const t = text.trim().replace(/\s+/g, " ");
  const shown = domains.filter((d) => d.toLowerCase().includes(t.toLowerCase()));
  const exact = domains.find((d) => d.toLowerCase() === t.toLowerCase());
  const row = "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10";
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div role="dialog" aria-label={`Domain for ${name}`} onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="crm-card crm-pop fixed z-50 flex flex-col p-1.5 shadow-2xl shadow-black/50" style={{ ...at, width: W, maxHeight: H, background: "var(--crm-panel-2)" }}>
        <p className="truncate px-2 pb-1.5 pt-1 text-[11px] font-semibold text-[var(--crm-ink-3)]">{current ? "Move" : "Add"} “{name}” to…</p>
        <form onSubmit={(e) => { e.preventDefault(); const pick = exact ?? (t ? shown[0] ?? t : ""); if (pick) onPick(pick); }} className="relative mb-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--crm-ink-3)]" />
          <input autoFocus={window.matchMedia("(hover: hover)").matches /* no surprise keyboard on phones */} value={text} onChange={(e) => setText(e.target.value)} maxLength={60} placeholder="Search or type a new one" aria-label="Search domains" className="crm-input pl-8" />
        </form>
        <div className="min-h-0 overflow-y-auto">
          {shown.map((d) => (
            <button key={d} onClick={() => onPick(d)} className={row}>
              <span className="min-w-0 flex-1 truncate">{d}</span>
              {d.toLowerCase() === current.toLowerCase() && <Check className="h-3.5 w-3.5 text-[#5ee39a]" />}
            </button>
          ))}
          {t && !exact && <button onClick={() => onPick(t)} className={`${row} text-[#8fbcff]`}><Plus className="h-3.5 w-3.5" /> <span className="truncate">Create “{t}”</span></button>}
          {current && !t && <button onClick={() => onPick("")} className={`${row} text-[var(--crm-ink-3)]`}><X className="h-3.5 w-3.5" /> Remove from {current}</button>}
        </div>
      </div>
    </>
  );
}
