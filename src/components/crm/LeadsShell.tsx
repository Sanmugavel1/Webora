"use client";

import { useEffect, useOptimistic, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { SOURCES, STAGES } from "@/lib/crm/config";
import { cn } from "@/lib/utils";

export type LeadParams = { q: string; stage: string; source: string; tag: string; domain: string; wa: string; sort: string };
const EMPTY: LeadParams = { q: "", stage: "", source: "", tag: "", domain: "", wa: "", sort: "" };

function hrefOf(p: LeadParams, page = 1) {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(p)) if (v) u.set(k, v);
  if (page > 1) u.set("page", String(page));
  const s = u.toString();
  return `/crm/leads${s ? `?${s}` : ""}`;
}

/**
 * Tabs, search, filters and paging for the Leads list. Everything applies by
 * itself: the control changes at once and the current list stays on screen
 * (dimmed) until the new one arrives, so the page never goes blank.
 */
export function LeadsShell({ params, page, pages, counts, domains, children }: {
  params: LeadParams; page: number; pages: number;
  counts: { all: number; yes: number; no: number; nodomain: number };
  domains: { domain: string; leads: number }[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [p, setP] = useOptimistic(params);
  const box = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Follow changes made elsewhere (Clear, sidebar, Back) without disturbing typing.
  useEffect(() => {
    if (box.current && document.activeElement !== box.current) box.current.value = params.q;
  }, [params.q]);
  useEffect(() => () => clearTimeout(timer.current), []);

  function go(change: Partial<LeadParams>, opts: { page?: number; replace?: boolean } = {}) {
    clearTimeout(timer.current);
    // Include whatever is in the search box, even if it was typed a moment ago.
    const next = { ...p, q: box.current?.value.trim() ?? p.q, ...change };
    start(() => {
      setP(next);
      const href = hrefOf(next, opts.page);
      if (opts.replace) router.replace(href, { scroll: false });
      else router.push(href, { scroll: Boolean(opts.page) });
    });
  }

  const noDomain = p.domain === "none";
  const tab = p.wa || (noDomain ? "nodomain" : "all");
  // On phones the tab row scrolls; keep the chosen tab fully visible.
  const tabRow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabRow.current, el = row?.querySelector<HTMLElement>("[aria-selected=true]");
    if (row && el) row.scrollTo({ left: el.offsetLeft - row.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [tab]);
  const inDomain = noDomain ? "" : p.domain; // leaving the "No domain" tab clears it
  const tabs = [
    { id: "all", label: "All leads", n: counts.all, to: { wa: "", domain: inDomain } },
    { id: "yes", label: "WhatsApp", n: counts.yes, to: { wa: "yes", domain: inDomain } },
    { id: "no", label: "No WhatsApp", n: counts.no, to: { wa: "no", domain: inDomain } },
    { id: "nodomain", label: "No domain", n: counts.nodomain, to: { wa: "", domain: "none" } },
  ];
  const filtered = Boolean(p.q || p.stage || p.source || p.tag || p.domain || p.wa);
  const known = domains.find((d) => d.domain.toLowerCase() === p.domain.toLowerCase())?.domain;

  return (
    <div aria-busy={pending}>
      {pending && <span className="crm-progress" aria-hidden />}
      <div ref={tabRow} className="mb-4 flex gap-1 overflow-x-auto border-b border-[var(--crm-line)]" role="tablist" aria-label="Lead lists">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => tab !== t.id && go(t.to)}
            className={cn("-mb-px flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-medium transition-colors", tab === t.id ? "border-[var(--color-blue)] text-white" : "border-transparent text-[var(--crm-ink-3)] hover:text-white")}>
            {t.label}
            <span className={cn("rounded-full px-2 py-0.5 text-[11px] tabular-nums", tab === t.id ? "bg-[var(--color-blue)]/25" : "bg-white/5")}>{t.n.toLocaleString("en-IN")}</span>
          </button>
        ))}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); go({}); }} className="mb-4 flex flex-wrap gap-2">
        <label className="relative min-w-0 flex-1 basis-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--crm-ink-3)]" />
          <input ref={box} defaultValue={params.q} placeholder="Search name, business, phone, email" className="crm-input pl-9" aria-label="Search" autoComplete="off"
            onChange={() => { clearTimeout(timer.current); timer.current = setTimeout(() => go({}, { replace: true }), 280); }} />
        </label>
        <select value={p.stage} onChange={(e) => go({ stage: e.target.value })} className="crm-input w-auto" aria-label="Stage">
          <option value="">All stages</option>
          {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <select value={p.source} onChange={(e) => go({ source: e.target.value })} className="crm-input w-auto" aria-label="Source">
          <option value="">All sources</option>
          {SOURCES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <select value={known ?? p.domain} onChange={(e) => go({ domain: e.target.value })} className="crm-input w-auto max-w-full" aria-label="Domain">
          <option value="">All domains</option>
          {domains.map((d) => <option key={d.domain} value={d.domain}>{d.domain} ({d.leads.toLocaleString("en-IN")})</option>)}
          {p.domain && !noDomain && !known && <option value={p.domain}>{p.domain}</option>}
          <option value="none">No domain set</option>
        </select>
        <select value={p.sort} onChange={(e) => go({ sort: e.target.value })} className="crm-input w-auto" aria-label="Sort">
          <option value="">Newest</option>
          <option value="updated">Recently active</option>
          <option value="value">Highest value</option>
          <option value="followup">Next follow-up</option>
        </select>
        {p.tag && <button type="button" onClick={() => go({ tag: "" })} className="crm-btn crm-btn-ghost">#{p.tag} <X className="h-3.5 w-3.5" /></button>}
        {filtered && <button type="button" onClick={() => { if (box.current) box.current.value = ""; go(EMPTY); }} className="crm-btn crm-btn-ghost">Clear</button>}
      </form>

      <div className={cn("transition-opacity duration-150", pending && "opacity-55")}>{children}</div>

      {pages > 1 && (
        <nav className="mt-4 flex items-center justify-center gap-2 text-sm" aria-label="Pages">
          <button disabled={page <= 1 || pending} onClick={() => go({}, { page: page - 1 })} className="crm-btn crm-btn-ghost crm-btn-sm">← Previous</button>
          <span className="px-2 text-[var(--crm-ink-3)]">Page {page} of {pages}</span>
          <button disabled={page >= pages || pending} onClick={() => go({}, { page: page + 1 })} className="crm-btn crm-btn-ghost crm-btn-sm">Next →</button>
        </nav>
      )}
    </div>
  );
}
