"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { finishImportAction, importLeadsAction } from "@/app/crm/actions";

/** RFC-4180-ish CSV parse — enough for spreadsheets exported from Excel/Sheets. */
function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

const FIELDS = [
  ["", "— skip —"], ["name", "Name"], ["phone", "Phone / WhatsApp"], ["email", "Email"], ["business", "Business / category"],
  ["domain", "Domain"], ["service", "Service"], ["source", "Source"], ["value", "Value (₹)"], ["tags", "Tags"], ["notes", "Notes"],
] as const;

/** Guesses what a column holds from its header; scraped lists use many spellings. */
function guessField(header: string) {
  const h = header.toLowerCase().replace(/[^a-z0-9@]+/g, " ").trim();
  if (!h) return "";
  if (/mail/.test(h)) return "email";
  if (/phone|mobile|whats ?app|\bcell|\btel|telephone|\bmob\b|contact (no|num|number)|\bph\b|ph no|phone no/.test(h)) return "phone";
  if (/^(name|full name|lead name|contact name|contact person|owner|owner name|person|title|place|place name|business name|company name|shop name|store name)$/.test(h)) return "name";
  if (/^(contact|lead)$/.test(h)) return "name";
  if (/^(business|company|category|categories|type|business type|main category|sub category)$/.test(h)) return "business";
  if (/^(domain|industry|niche|segment|sector)$/.test(h)) return "domain";
  if (/^(service|project|looking for|requirement|interest)$/.test(h)) return "service";
  if (/^(source|lead source|channel)$/.test(h)) return "source";
  if (/^(value|amount|deal value|budget)$/.test(h)) return "value";
  if (/^(tag|tags|label|labels)$/.test(h)) return "tags";
  if (/note|address|location|city|area|street|locality|rating|review|website|url|link|map|remark|comment|description|hours|pin ?code|district|state/.test(h)) return "notes";
  return "";
}

const looksPhone = (v: string) => /^[+(]?\d[\d\s\-().]{6,}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 8;
const looksEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/** Picks a field for every column: header first, then the cells themselves for phone/email. */
function autoMap(head: string[], body: string[][]) {
  const map = head.map(guessField);
  const sample = body.slice(0, 200);
  const share = (i: number, test: (v: string) => boolean) => {
    const vals = sample.map((r) => r[i] ?? "").filter((v) => v.trim());
    return vals.length ? vals.filter(test).length / vals.length : 0;
  };
  // A "Contact" column full of numbers is a phone column, not a name.
  map.forEach((f, i) => { if (f === "name" && !map.includes("phone") && share(i, looksPhone) > 0.5) map[i] = "phone"; });
  for (const [field, test] of [["phone", looksPhone], ["email", looksEmail]] as const) {
    if (map.includes(field)) continue;
    let best = -1, bestShare = 0.5;
    head.forEach((_, i) => { if (map[i] !== "name") { const s = share(i, test); if (s > bestShare) { best = i; bestShare = s; } } });
    if (best >= 0) map[best] = field;
  }
  // Only one column can be the name / phone / email etc. — extra ones go to notes.
  const seen = new Set<string>();
  return map.map((f, i) => {
    if (!f || f === "notes" || f === "tags") return f;
    if (seen.has(f)) return guessField(head[i]) === f ? "notes" : "";
    seen.add(f);
    return f;
  });
}

const BATCH = 100;
type Pending = { file: string; head: string[]; body: string[][]; map: string[] };

export function ImportCsv({ domains = [] }: { domains?: string[] }) {
  const input = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [followups, setFollowups] = useState(true);
  const [pending, setPending] = useState<Pending | null>(null);
  const [fileDomain, setFileDomain] = useState("");

  async function onFile(file: File) {
    setMsg("");
    const [head, ...body] = parseCsv((await file.text()).replace(/^\uFEFF/, ""));
    if (!head || !body.length) return setMsg("That file looks empty.");
    setFileDomain("");
    setPending({ file: file.name, head, body, map: autoMap(head, body) });
  }

  async function run(p: Pending) {
    const at = (f: string) => p.map.flatMap((m, i) => (m === f ? [i] : []));
    const one = (r: string[], f: string) => { const i = at(f)[0]; return i === undefined ? "" : (r[i] ?? "").trim(); };
    const noteCols = at("notes");
    const tagCols = at("tags");
    const d = fileDomain.trim();
    const rows = p.body.map((r) => ({
      name: one(r, "name"),
      phone: one(r, "phone"),
      email: one(r, "email"),
      business: one(r, "business"),
      domain: d || one(r, "domain"),
      service: one(r, "service"),
      source: one(r, "source"),
      value: one(r, "value"),
      tags: tagCols.map((i) => r[i] ?? "").filter((v) => v.trim()).join(","),
      notes: noteCols.map((i) => { const v = (r[i] ?? "").trim(); return v && noteCols.length > 1 ? `${p.head[i].trim()}: ${v}` : v; }).filter(Boolean).join(" | "),
    })).filter((r) => r.name);
    setPending(null);

    // Small batches, one after another: each request stays quick, a slow
    // network can't time out the whole file, and progress is visible.
    let created = 0, merged = 0, failed = 0;
    setProgress({ done: 0, total: rows.length });
    for (let i = 0; i < rows.length; i += BATCH) {
      const chunk = rows.slice(i, i + BATCH);
      let ok = false;
      for (let attempt = 0; attempt < 3 && !ok; attempt++) {
        try {
          const res = await importLeadsAction(chunk, followups);
          created += res.created;
          merged += res.merged;
          ok = true;
        } catch {
          await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        }
      }
      if (!ok) failed += chunk.length;
      setProgress({ done: Math.min(i + BATCH, rows.length), total: rows.length });
    }
    await finishImportAction().catch(() => {}); // refreshes the page
    setProgress(null);
    setMsg(
      `Imported ${created} new lead${created === 1 ? "" : "s"}${merged ? `, ${merged} matched existing (updated, not copied)` : ""}${d ? ` into “${d}”` : ""}` +
        (failed ? ` — ${failed} row${failed === 1 ? "" : "s"} couldn’t be saved (network?), try importing the file again; duplicates are merged.` : "."),
    );
  }

  const busy = progress !== null;
  return (
    <div className="flex flex-col items-end gap-1.5">
      <input ref={input} type="file" accept=".csv,text/csv" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }} />
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs text-[var(--crm-ink-2)]" title="Puts imported leads into your active “new lead” follow-up sequences">
          <input type="checkbox" checked={followups} disabled={busy} onChange={(e) => setFollowups(e.target.checked)} className="accent-[var(--color-blue)]" />
          Start follow-ups
        </label>
        <button type="button" disabled={busy} onClick={() => input.current?.click()} className="crm-btn crm-btn-ghost" title="Pick a CSV file — you choose which column is the name, phone, etc. before anything is saved">
          <Upload className="h-4 w-4" /> {busy ? `Importing ${progress.done} / ${progress.total}…` : "Import CSV"}
        </button>
      </div>
      {busy && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={progress.done} aria-valuemax={progress.total}>
          <div className="h-full rounded-full bg-[var(--color-blue)] transition-[width] duration-300" style={{ width: `${(progress.done / Math.max(1, progress.total)) * 100}%` }} />
        </div>
      )}
      {msg && <p className="max-w-xs text-right text-xs text-[var(--crm-ink-2)]">{msg}</p>}
      {pending && <MapColumns p={pending} domains={domains} domain={fileDomain} setDomain={setFileDomain} onChange={setPending} onCancel={() => setPending(null)} onImport={() => run(pending)} />}
    </div>
  );
}

function MapColumns({ p, domains, domain, setDomain, onChange, onCancel, onImport }: {
  p: Pending; domains: string[]; domain: string; setDomain: (d: string) => void;
  onChange: (p: Pending) => void; onCancel: () => void; onImport: () => void;
}) {
  const has = (f: string) => p.map.includes(f);
  const rows = p.body.filter((r) => { const i = p.map.indexOf("name"); return i >= 0 && (r[i] ?? "").trim(); }).length;
  const sample = (i: number) => p.body.slice(0, 50).map((r) => (r[i] ?? "").trim()).find(Boolean) ?? "";
  const set = (i: number, f: string) => onChange({ ...p, map: p.map.map((m, j) => (j === i ? f : f && f !== "notes" && f !== "tags" && m === f ? "" : m)) });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Match CSV columns">
      <div className="crm-card flex max-h-[92vh] w-full max-w-2xl flex-col rounded-b-none sm:rounded-b-[inherit]" style={{ background: "var(--crm-panel-2)" }}>
        <div className="border-b border-[var(--crm-line)] px-4 py-3">
          <p className="font-semibold">Import “{p.file}”</p>
          <p className="text-xs text-[var(--crm-ink-3)]">{p.body.length.toLocaleString("en-IN")} rows · check what each column is, then import. Nothing is saved until you tap Import.</p>
        </div>
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3">
          {p.head.map((h, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{h.trim() || `Column ${i + 1}`}</p>
                <p className="truncate text-xs text-[var(--crm-ink-3)]">{sample(i) || "(empty)"}</p>
              </div>
              <select value={p.map[i]} onChange={(e) => set(i, e.target.value)} className="crm-input w-40 shrink-0 text-sm sm:w-56" aria-label={`What is “${h}”?`}>
                {FIELDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="space-y-2 border-t border-[var(--crm-line)] px-4 py-3 text-sm">
          <label className="flex flex-wrap items-center gap-2">
            <span className="text-[var(--crm-ink-2)]">Domain for these leads</span>
            <input value={domain} onChange={(e) => setDomain(e.target.value)} list="crm-import-domains" maxLength={60}
              placeholder={has("domain") ? "From the file’s Domain column" : "Pick or type a new one, e.g. Goa stays"} className="crm-input min-w-0 flex-1" />
            <datalist id="crm-import-domains">{domains.map((d) => <option key={d} value={d} />)}</datalist>
          </label>
          {domain.trim() && !domains.some((d) => d.toLowerCase() === domain.trim().toLowerCase()) && (
            <p className="text-xs text-emerald-300">New domain “{domain.trim()}” will be created.</p>
          )}
          {!has("name") && <p className="text-xs text-rose-300">Pick which column is the Name — rows need a name.</p>}
          {has("name") && !has("phone") && !has("email") && (
            <p className="text-xs text-amber-300">No Phone or Email column picked — these leads won’t get the 💬 WhatsApp button or emails. If the file has numbers, set that column to “Phone / WhatsApp”.</p>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={onCancel} className="crm-btn crm-btn-ghost">Cancel</button>
            <button type="button" disabled={!has("name") || !rows} onClick={onImport} className="crm-btn crm-btn-primary">Import {rows.toLocaleString("en-IN")} lead{rows === 1 ? "" : "s"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
