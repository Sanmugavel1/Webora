"use client";

import Link from "next/link";
import { memo, useCallback, useMemo, useState, useSyncExternalStore, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, MessageCircle, Pencil, Shapes, SkipForward, Trash2, X } from "lucide-react";
import { deleteLeadsAction, noWhatsappAction, scheduleEmailAction, setDomainAction, whatsappSentAction } from "@/app/crm/actions";
import { NO_WHATSAPP_TAG, sourceLabel, type StageId } from "@/lib/crm/config";
import { fmtDate, inr, timeAgo } from "@/lib/crm/format";
import { renderTemplate, waLink } from "@/lib/crm/template";
import { StageBadge } from "./ui";
import { WaConfirm } from "./WaConfirm";
import { cn } from "@/lib/utils";

export type LeadRow = {
  id: number;
  name: string;
  business: string;
  domain: string;
  email: string;
  phone: string;
  service: string;
  source: string;
  stage: StageId;
  value: number;
  tags: string[];
  agent_name: string | null;
  next_followup_at: string | null;
  created_at: string;
};
type Filter = { q: string; stage: string; source: string; tag: string; domain: string };
type Tpl = { id: number; name: string; subject: string; body: string };
type WaTpl = { id: number; name: string; body: string; domain: string };

const WA_KEY = "crm-wa-format";
const waListeners = new Set<() => void>();
function subscribeWa(fn: () => void) { waListeners.add(fn); return () => { waListeners.delete(fn); }; }
let waMem = ""; // fallback when browser storage is blocked
function readWa() { try { return localStorage.getItem(WA_KEY) ?? waMem; } catch { return waMem; } }
function pickWa(v: string) { waMem = v; try { localStorage.setItem(WA_KEY, v); } catch {} waListeners.forEach((fn) => fn()); }

/** A day in India time as yyyy-mm-dd, for the date picker. */
const istDay = (offsetDays = 0) => new Date(Date.now() + 5.5 * 3600_000 + offsetDays * 86_400_000).toISOString().slice(0, 10);
const todayIst = () => istDay();
/** Default to the next 9 AM: today if it's still early, otherwise tomorrow. */
const defaultDay = () => (new Date(Date.now() + 5.5 * 3600_000).getUTCHours() < 9 ? istDay() : istDay(1));

const WIDE = "(min-width: 768px)";
function subscribeWide(fn: () => void) { const m = window.matchMedia(WIDE); m.addEventListener("change", fn); return () => m.removeEventListener("change", fn); }

export function LeadsTable({ leads, total, filter, emailTemplates, waTemplates, emailReady, domains, mobile = false }: { leads: LeadRow[]; total: number; filter: Filter; emailTemplates: Tpl[]; waTemplates: WaTpl[]; emailReady: boolean; domains: string[]; mobile?: boolean }) {
  // Only one layout is built: the table on wide screens, cards on phones.
  // (Building both doubled the page on phones.) The server guesses from the device.
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => !mobile);
  // The chosen WhatsApp format is remembered on this device.
  const saved = useSyncExternalStore(subscribeWa, readWa, () => "");
  // Filtered to one domain → only that domain's formats plus the all-domain ones.
  const waShown = filter.domain && filter.domain !== "none"
    ? waTemplates.filter((t) => !t.domain || t.domain.toLowerCase() === filter.domain.toLowerCase())
    : waTemplates;
  const waGroups = [...waShown.reduce((m, t) => m.set(t.domain, [...(m.get(t.domain) ?? []), t]), new Map<string, WaTpl[]>())]
    .sort(([a], [b]) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)));
  const waTpl = waShown.find((t) => String(t.id) === saved) ?? null;
  const waId = waTpl ? saved : "";
  const [sel, setSel] = useState<Set<number>>(new Set());
  const [allMatching, setAllMatching] = useState(false);
  const [open, setOpen] = useState<"" | "email" | "domain" | "whatsapp">("");
  const [deleting, startDelete] = useTransition();
  const router = useRouter();
  const pageIds = leads.map((l) => l.id);
  const allOnPage = pageIds.length > 0 && pageIds.every((id) => sel.has(id));
  const count = allMatching ? total : sel.size;

  const toggle = useCallback((id: number) => {
    setAllMatching(false);
    setSel((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  }, [setAllMatching, setSel]);
  function togglePage() {
    setAllMatching(false);
    setSel((s) => { const n = new Set(s); pageIds.forEach((id) => (allOnPage ? n.delete(id) : n.add(id))); return n; });
  }
  const clear = useCallback(() => { setSel(new Set()); setAllMatching(false); setOpen(""); }, [setSel, setAllMatching, setOpen]);

  function setDomain(target: { ids: number[] | null; filter: Filter | null }, d: string) {
    startDelete(async () => {
      try {
        await setDomainAction(target, d); // the action refreshes the page itself
        clear();
      } catch {
        alert("Couldn't reach the server — check your connection and try again.");
      }
    });
  }

  const remove = useCallback((target: { ids: number[] | null; filter: Filter | null }, n: number, label?: string) => {
    const what = label ?? `${n.toLocaleString("en-IN")} lead${n === 1 ? "" : "s"}`;
    if (!confirm(`Delete ${what} and their whole history? This can't be undone.`)) return;
    startDelete(async () => {
      try {
        await deleteLeadsAction(target); // the action refreshes the page itself
        clear();
      } catch {
        alert("Couldn't reach the server — check your connection and try again.");
      }
    });
  }, [clear]);
  const removeOne = useCallback((id: number, name: string) => remove({ ids: [id], filter: null }, 1, name), [remove]);

  return (
    <>
      <div className="crm-card mb-3 flex flex-wrap items-center gap-2 px-4 py-3 text-sm">
        <MessageCircle className="h-4 w-4 text-[#25d366]" />
        <span className="font-medium">WhatsApp format</span>
        <select value={waId} onChange={(e) => pickWa(e.target.value)} className="crm-input w-auto min-w-48" aria-label="WhatsApp format">
          <option value="">Just “Hi name,”</option>
          {waGroups.map(([d, list]) => (
            <optgroup key={d || "all"} label={d ? `${d} formats` : "All-domain formats"}>
              {list.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </optgroup>
          ))}
        </select>
        <Link href={filter.domain && filter.domain !== "none" ? `/crm/templates/new?domain=${encodeURIComponent(filter.domain)}` : "/crm/templates/new"} className="text-xs text-[#8fbcff] hover:underline">+ new format</Link>
        <span className="text-xs text-[var(--crm-ink-3)]">Tap 💬 on a lead → pick a format (this one is marked “chosen”) → WhatsApp opens with it ready → come back and tap “Sent” (moves it to Contacted) or “Not on WhatsApp” (tags it, stage unchanged). Or tick leads → “Send WhatsApp” to go one after another.</span>
      </div>

      {wide ? (
      <div className="crm-card overflow-x-auto">
        <table className="crm-table">
          <thead>
            <tr>
              <th className="w-10"><input type="checkbox" checked={allMatching || allOnPage} onChange={togglePage} aria-label="Select all on this page" className="h-4 w-4 cursor-pointer accent-[var(--color-blue)]" /></th>
              <th>Lead</th><th>Domain</th><th>Stage</th><th>Service</th><th>Source</th><th className="text-right">Value</th><th>Next follow-up</th><th>Added</th><th className="w-24" />
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <LeadTr key={l.id} l={l} checked={allMatching || sel.has(l.id)} onToggle={toggle} onRemove={removeOne} deleting={deleting} tpl={waTpl} all={waTemplates} />
            ))}
          </tbody>
        </table>
      </div>
      ) : (
      <ul className="space-y-2">
        {leads.map((l) => (
          <LeadCard key={l.id} l={l} checked={allMatching || sel.has(l.id)} onToggle={toggle} onRemove={removeOne} deleting={deleting} tpl={waTpl} all={waTemplates} />
        ))}
      </ul>
      )}

      {count > 0 && (
        <div className="sticky bottom-3 z-20 mt-4">
          <div className="crm-card border-[var(--color-blue)]/40 p-3 shadow-2xl shadow-black/40 sm:p-4" style={{ background: "var(--crm-panel-2)" }}>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold">{count.toLocaleString("en-IN")} selected</span>
              {!allMatching && allOnPage && total > leads.length && (
                <button onClick={() => setAllMatching(true)} className="text-xs text-[#8fbcff] underline-offset-2 hover:underline">
                  Select all {total.toLocaleString("en-IN")} matching leads
                </button>
              )}
              <span className="ml-auto flex flex-wrap gap-2">
                <button onClick={() => setOpen((o) => (o === "whatsapp" ? "" : "whatsapp"))} className="crm-btn crm-btn-wa crm-btn-sm"><MessageCircle className="h-3.5 w-3.5" /> Send WhatsApp</button>
                <button onClick={() => setOpen((o) => (o === "email" ? "" : "email"))} className="crm-btn crm-btn-primary crm-btn-sm"><CalendarClock className="h-3.5 w-3.5" /> Schedule email</button>
                <button disabled={deleting} onClick={() => setOpen((o) => (o === "domain" ? "" : "domain"))} className="crm-btn crm-btn-ghost crm-btn-sm"><Shapes className="h-3.5 w-3.5" /> Move to domain</button>
                <button disabled={deleting} onClick={() => remove(allMatching ? { ids: null, filter } : { ids: [...sel], filter: null }, count)} className="crm-btn crm-btn-danger crm-btn-sm"><Trash2 className="h-3.5 w-3.5" /> {deleting ? "Deleting…" : "Delete"}</button>
                <button onClick={clear} className="crm-btn crm-btn-ghost crm-btn-sm" aria-label="Clear selection"><X className="h-3.5 w-3.5" /></button>
              </span>
            </div>
            {open === "whatsapp" && (
              <WhatsAppQueue
                leads={leads.filter((l) => (allMatching || sel.has(l.id)) && l.phone && !l.tags.includes(NO_WHATSAPP_TAG))}
                skipped={leads.filter((l) => (allMatching || sel.has(l.id)) && (!l.phone || l.tags.includes(NO_WHATSAPP_TAG))).length}
                more={allMatching && total > leads.length}
                tpl={waTpl}
                onDone={() => { clear(); router.refresh(); }}
              />
            )}
            {open === "domain" && (
              <MoveDomainForm domains={domains} count={count} busy={deleting} onMove={(d) => setDomain(allMatching ? { ids: null, filter } : { ids: [...sel], filter: null }, d)} />
            )}
            {open === "email" && (
              <ScheduleForm
                templates={emailTemplates}
                emailReady={emailReady}
                sample={leads.find((l) => allMatching || sel.has(l.id)) ?? leads[0]}
                target={allMatching ? { ids: null, filter } : { ids: [...sel], filter: null }}
                onDone={clear}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

type RowProps = { l: LeadRow; checked: boolean; onToggle: (id: number) => void; onRemove: (id: number, name: string) => void; deleting: boolean; tpl: WaTpl | null; all: WaTpl[] };

const LeadTr = memo(function LeadTr({ l, checked, onToggle, onRemove, deleting, tpl, all }: RowProps) {
  return (
    <tr className={cn(checked && "bg-[var(--color-blue)]/[0.07]")}>
      <td><input type="checkbox" checked={checked} onChange={() => onToggle(l.id)} aria-label={`Select ${l.name}`} className="h-4 w-4 cursor-pointer accent-[var(--color-blue)]" /></td>
      <td>
        <Link href={`/crm/leads/${l.id}`} className="font-medium hover:underline">{l.name}</Link>
        <div className="text-xs text-[var(--crm-ink-3)]">{[l.business, l.phone].filter(Boolean).join(" · ") || l.email}</div>
      {!l.phone && <div className="text-[11px] text-amber-300/80">No phone number — edit to add one for WhatsApp</div>}
        {l.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {l.tags.map((t) => <Link key={t} href={`/crm/leads?tag=${encodeURIComponent(t)}`} className="rounded bg-white/5 px-1.5 text-[10px] text-[var(--crm-ink-2)]">#{t}</Link>)}
          </div>
        )}
      </td>
      <td>{l.domain ? <Link href={`/crm/leads?domain=${encodeURIComponent(l.domain)}`} className="text-[var(--crm-ink-2)] hover:underline">{l.domain}</Link> : <span className="text-[var(--crm-ink-3)]">—</span>}</td>
      <td><StageBadge stage={l.stage} /></td>
      <td className="text-[var(--crm-ink-2)]">{l.service || "—"}</td>
      <td className="text-[var(--crm-ink-2)]">{sourceLabel(l.source)}</td>
      <td className="text-right tabular-nums">{l.value ? inr(l.value) : "—"}</td>
      <td suppressHydrationWarning className={l.next_followup_at && new Date(l.next_followup_at) < new Date() ? "text-amber-300" : "text-[var(--crm-ink-2)]"}>{fmtDate(l.next_followup_at, true)}</td>
      <td suppressHydrationWarning className="text-[var(--crm-ink-3)]">{timeAgo(l.created_at)}</td>
      <td className="whitespace-nowrap">
        {l.phone && <WhatsAppLink lead={l} tpl={tpl} all={all} className="inline-flex rounded p-1 text-[#25d366] hover:bg-[#25d366]/10" />}
        <Link href={`/crm/leads/${l.id}#edit`} className="inline-flex rounded p-1 text-[var(--crm-ink-3)] hover:bg-white/5 hover:text-[var(--crm-ink)]" aria-label={`Edit ${l.name}`} title="Edit lead">
          <Pencil className="h-4 w-4" />
        </Link>
        <button disabled={deleting} onClick={() => onRemove(l.id, l.name)} className="rounded p-1 text-[var(--crm-ink-3)] hover:bg-rose-500/10 hover:text-rose-300" aria-label={`Delete ${l.name}`} title="Delete lead">
          <Trash2 className="h-4 w-4" />
        </button>
      </td>
    </tr>
  );
});

const LeadCard = memo(function LeadCard({ l, checked, onToggle, onRemove, deleting, tpl, all }: RowProps) {
  return (
    <li className="crm-card flex items-start gap-3 p-4">
      <span className="pt-0.5"><input type="checkbox" checked={checked} onChange={() => onToggle(l.id)} aria-label={`Select ${l.name}`} className="h-4 w-4 cursor-pointer accent-[var(--color-blue)]" /></span>
      <Link href={`/crm/leads/${l.id}`} className="flex min-w-0 flex-1 items-start gap-3">
        <span className="min-w-0 flex-1">
          <span className="block font-medium">{l.name}</span>
          <span className="block truncate text-xs text-[var(--crm-ink-3)]">{[l.domain, l.business].filter(Boolean).join(" · ") || "—"}</span>
          {!l.phone && <span className="mt-1 block text-[11px] text-amber-300/80">No phone number — tap ✏️ to add one for WhatsApp</span>}
          <span className="mt-2 flex items-center gap-2"><StageBadge stage={l.stage} />{l.value > 0 && <span className="text-xs tabular-nums">{inr(l.value)}</span>}</span>
        </span>
        <span suppressHydrationWarning className="text-xs text-[var(--crm-ink-3)]">{timeAgo(l.created_at)}</span>
      </Link>
      {l.phone && <WhatsAppLink lead={l} tpl={tpl} all={all} className="rounded p-1 text-[#25d366]" />}
      <Link href={`/crm/leads/${l.id}#edit`} className="rounded p-1 text-[var(--crm-ink-3)] hover:text-[var(--crm-ink)]" aria-label={`Edit ${l.name}`}>
        <Pencil className="h-4 w-4" />
      </Link>
      <button disabled={deleting} onClick={() => onRemove(l.id, l.name)} className="rounded p-1 text-[var(--crm-ink-3)] hover:text-rose-300" aria-label={`Delete ${l.name}`}>
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
});

function waMessage(lead: LeadRow, tpl: WaTpl | null) {
  return tpl ? renderTemplate(tpl.body, lead) : `Hi ${lead.name.split(" ")[0]}, `;
}

/**
 * 💬 on a row: a small menu of formats for this lead (its domain's formats
 * first, then all-domain ones). Picking one opens WhatsApp already filled in;
 * the lead only moves New → Contacted once the agent confirms it was sent.
 */
function WhatsAppLink({ lead, tpl, all, className }: { lead: LeadRow; tpl: WaTpl | null; all: WaTpl[]; className: string }) {
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [opened, setOpened] = useState<{ t: WaTpl | null; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const noWa = lead.tags.includes(NO_WHATSAPP_TAG);
  const own = (t: WaTpl) => !!lead.domain && t.domain.toLowerCase() === lead.domain.toLowerCase();
  const options = all.filter((t) => !t.domain || own(t)).sort((a, b) => Number(own(b)) - Number(own(a)));
  if (tpl && !options.some((t) => t.id === tpl.id)) options.unshift(tpl);

  function close() { setPos(null); setOpened(null); }

  function finish(action: Promise<unknown>) {
    setBusy(true);
    // The action refreshes the page itself; no second reload needed.
    action.catch(() => {}).finally(() => { setBusy(false); close(); });
  }

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    if (pos) return close();
    const r = e.currentTarget.getBoundingClientRect();
    // Fixed position so the table's scroll box can't clip it; flip up near the bottom.
    const h = Math.min(320, 44 + (options.length + 1) * 40);
    setPos({ top: r.bottom + h > window.innerHeight ? Math.max(8, r.top - h) : r.bottom + 4, left: Math.max(8, Math.min(r.right - 288, window.innerWidth - 296)) });
  }

  function item(t: WaTpl | null) {
    const text = waMessage(lead, t);
    return (
      <a
        key={t?.id ?? "hi"}
        href={waLink(lead.phone, text)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setOpened({ t, text })}
        className="block rounded-lg px-3 py-2 text-left hover:bg-white/10"
        title={text}
      >
        <span className="flex items-center gap-2 text-sm">
          {t?.name ?? "Just “Hi name,”"}
          {t && t.id === tpl?.id && <span className="rounded bg-[#25d366]/15 px-1.5 text-[10px] text-[#7ee2a8]">chosen</span>}
          {t?.domain && <span className="ml-auto text-[10px] text-[var(--crm-ink-3)]">{t.domain}</span>}
        </span>
        <span className="block truncate text-xs text-[var(--crm-ink-3)]">{text}</span>
      </a>
    );
  }

  return (
    <>
      <button onClick={toggle} className={cn(className, noWa && "opacity-40")} aria-label={`WhatsApp ${lead.name}`} aria-expanded={!!pos} title={noWa ? "Marked as not on WhatsApp — open anyway" : "Choose a format and open WhatsApp"}>
        <MessageCircle className="h-4 w-4" />
      </button>
      {pos && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => !busy && close()} />
          <div className="crm-card fixed z-50 max-h-80 w-72 overflow-y-auto p-1.5 shadow-2xl shadow-black/50" style={{ top: pos.top, left: pos.left, background: "var(--crm-panel-2)" }}>
            {opened ? (
              <div className="p-2">
                <p className="mb-2 text-sm font-medium">{lead.name} <span className="font-normal text-[var(--crm-ink-3)]">{lead.phone}</span></p>
                <WaConfirm
                  busy={busy}
                  onSent={() => finish(whatsappSentAction(lead.id, opened.t ? opened.text : "", opened.t?.name))}
                  onNoWhatsapp={() => finish(noWhatsappAction({ leadId: lead.id }))}
                  onCancel={close}
                />
              </div>
            ) : (
              <>
                <p className="px-3 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--crm-ink-3)]">WhatsApp {lead.name.split(" ")[0]} with…</p>
                {options.map((t) => item(t))}
                {item(null)}
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}

/**
 * One tap per lead: browsers only let a click open one WhatsApp tab, so the
 * ticked leads are sent in turn. After each chat opens the agent says whether
 * it went through, so numbers not on WhatsApp aren't marked "Contacted".
 */
function WhatsAppQueue({ leads, skipped, more, tpl, onDone }: { leads: LeadRow[]; skipped: number; more: boolean; tpl: WaTpl | null; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [sent, setSent] = useState(0);
  const [noWa, setNoWa] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const cur = leads[i];
  const next = () => { setWaiting(false); setI((n) => n + 1); };
  if (!cur) {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[var(--crm-line)] pt-3 text-sm">
        <span>✅ Done — {sent} WhatsApp{sent === 1 ? "" : "s"} sent{noWa ? `, ${noWa} not on WhatsApp` : ""}{skipped ? `, ${skipped} skipped (no phone / not on WhatsApp)` : ""}.</span>
        <button onClick={onDone} className="crm-btn crm-btn-ghost crm-btn-sm">Close</button>
      </div>
    );
  }
  const text = waMessage(cur, tpl);
  return (
    <div className="mt-3 grid gap-3 border-t border-[var(--crm-line)] pt-3 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-2 text-sm">
        <p className="text-[var(--crm-ink-2)]">
          {i + 1} of {leads.length}{skipped ? ` · ${skipped} skipped (no phone / not on WhatsApp)` : ""}{more ? " · this page only" : ""} · format: <b>{tpl?.name ?? "Just “Hi name,”"}</b>
        </p>
        <p className="text-base font-semibold">{cur.name} <span className="text-sm font-normal text-[var(--crm-ink-3)]">{cur.phone}</span></p>
        {waiting ? (
          <WaConfirm
            next={i + 1 < leads.length}
            onSent={() => { whatsappSentAction(cur.id, tpl ? text : "", tpl?.name).catch(() => {}); setSent((n) => n + 1); next(); }}
            onNoWhatsapp={() => { noWhatsappAction({ leadId: cur.id }).catch(() => {}); setNoWa((n) => n + 1); next(); }}
            onCancel={() => setWaiting(false)}
          />
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => { window.open(waLink(cur.phone, text), "_blank", "noopener"); setWaiting(true); }}
              className="crm-btn crm-btn-wa"
            >
              <MessageCircle className="h-4 w-4" /> Open WhatsApp
            </button>
            <button onClick={next} className="crm-btn crm-btn-ghost"><SkipForward className="h-4 w-4" /> Skip</button>
          </div>
        )}
        <p className="text-xs text-[var(--crm-ink-3)]">Press Send in WhatsApp, then come back and tell the CRM whether it went through.</p>
      </div>
      <p className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#0b141a] p-3 text-[13px] leading-relaxed text-[#e9edef]">{text}</p>
    </div>
  );
}

const NEW = "__new";

function MoveDomainForm({ domains, count, busy, onMove }: { domains: string[]; count: number; busy: boolean; onMove: (domain: string) => void }) {
  const [pick, setPick] = useState(domains[0] ?? NEW);
  const [name, setName] = useState("");
  const target = pick === NEW ? name.trim() : pick;
  return (
    <div className="mt-3 flex flex-wrap items-end gap-2 border-t border-[var(--crm-line)] pt-3">
      <label className="block min-w-48 flex-1 sm:flex-none">
        <span className="crm-label">Move {count.toLocaleString("en-IN")} lead{count === 1 ? "" : "s"} to</span>
        <select value={pick} onChange={(e) => setPick(e.target.value)} className="crm-input">
          {domains.map((d) => <option key={d} value={d}>{d}</option>)}
          <option value={NEW}>+ New domain…</option>
          <option value="">No domain (clear)</option>
        </select>
      </label>
      {pick === NEW && (
        <label className="block min-w-48 flex-1 sm:flex-none">
          <span className="crm-label">New domain name</span>
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Bakery" maxLength={60} className="crm-input" />
        </label>
      )}
      <button disabled={busy || (pick === NEW && !target)} onClick={() => onMove(target)} className="crm-btn crm-btn-primary">
        {busy ? "Moving…" : "Move"}
      </button>
    </div>
  );
}

function ScheduleForm({ templates, emailReady, sample, target, onDone }: { templates: Tpl[]; emailReady: boolean; sample?: LeadRow; target: { ids: number[] | null; filter: Filter | null }; onDone: () => void }) {
  const [tplId, setTplId] = useState(templates[0]?.id ? String(templates[0].id) : "");
  const [day, setDay] = useState(defaultDay);
  const [time, setTime] = useState("09:00");
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const tpl = templates.find((t) => String(t.id) === tplId);
  const preview = useMemo(() => (tpl && sample ? { subject: renderTemplate(tpl.subject, sample), body: renderTemplate(tpl.body, sample) } : null), [tpl, sample]);

  if (templates.length === 0) {
    return <p className="mt-3 text-sm text-[var(--crm-ink-2)]">No email formats yet — <Link href="/crm/templates/new" className="underline">create one</Link> (channel: Email) first.</p>;
  }

  function submit() {
    setMsg("");
    const when = new Date(`${day}T${time}:00+05:30`);
    if (when.getTime() < Date.now() - 60_000 && !confirm("That time has already passed — send these emails right away?")) return;
    start(async () => {
      try {
        const r = await scheduleEmailAction({ ...target, templateId: Number(tplId), when: when.toISOString() });
        if (r.error) return setMsg(r.error);
        const skipped = r.skipped ? ` ${r.skipped} skipped (no email address).` : "";
        alert(`Scheduled ${r.scheduled} email${r.scheduled === 1 ? "" : "s"} for ${when.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}.${skipped}${r.emailReady ? "" : "\n\nGmail isn't connected yet — they'll wait and go out automatically once it is."}`);
        onDone();
      } catch {
        setMsg("Couldn't reach the server — check your connection and try again.");
      }
    });
  }

  return (
    <div className="mt-3 grid gap-3 border-t border-[var(--crm-line)] pt-3 lg:grid-cols-2">
      <div className="space-y-3">
        <label className="block">
          <span className="crm-label">Email format</span>
          <select value={tplId} onChange={(e) => setTplId(e.target.value)} className="crm-input">
            {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="crm-label">Day</span>
            <input type="date" value={day} min={todayIst()} onChange={(e) => setDay(e.target.value)} className="crm-input" />
          </label>
          <label className="block">
            <span className="crm-label">Time (India)</span>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="crm-input" />
          </label>
        </div>
        <p className="text-xs text-[var(--crm-ink-3)]">
          {emailReady
            ? "Sends from webora99@gmail.com at that time whenever the CRM is open, otherwise at the next automatic run (9 AM, 1 PM, 6 PM)."
            : "⚠ Gmail isn't connected yet (Settings). Emails are saved and will send automatically once it is."}
        </p>
        {msg && <p className="text-sm text-rose-300">{msg}</p>}
        <button disabled={pending || !tplId || !day} onClick={submit} className="crm-btn crm-btn-primary w-full sm:w-auto">
          {pending ? "Scheduling…" : "Schedule emails"}
        </button>
      </div>
      {preview && (
        <div className="rounded-xl bg-white p-4 text-[#1f2937]">
          <p className="mb-1 text-[11px] text-gray-500">Preview for {sample?.name}{sample?.email ? ` <${sample.email}>` : " (no email — will be skipped)"}</p>
          <p className="mb-2 border-b border-gray-200 pb-2 text-sm font-semibold">{preview.subject || "(no subject)"}</p>
          <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-[13px] leading-relaxed">{preview.body}</p>
        </div>
      )}
    </div>
  );
}
