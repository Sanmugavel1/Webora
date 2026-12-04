import Link from "@/components/crm/HoverLink";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { Download, Shapes, UserPlus } from "lucide-react";
import { requireUser } from "@/lib/crm/auth";
import { q } from "@/lib/crm/db";
import { LEAD_SELECT, type Lead } from "@/lib/crm/engine";
import { leadTabCounts, leadWhere, NO_DOMAIN } from "@/lib/crm/leadQuery";
import { listDomains } from "@/lib/crm/domains";
import { channelStatus } from "@/lib/crm/messaging";
import { Empty, PageTitle } from "@/components/crm/ui";
import { LeadsShell } from "@/components/crm/LeadsShell";
import { LeadsTable } from "@/components/crm/LeadsTable";
import { ImportCsv } from "@/components/crm/ImportCsv";

export const metadata = { title: "Leads" };
// CSV import batches and bulk scheduling run as server actions on this page.
export const maxDuration = 60;

const PAGE_SIZE = 100;

export default async function LeadsPage({ searchParams }: PageProps<"/crm/leads">) {
  await requireUser();
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const term = one(sp.q).trim();
  const stage = one(sp.stage);
  const source = one(sp.source);
  const tag = one(sp.tag);
  const domain = one(sp.domain);
  const wa = ["yes", "no"].includes(one(sp.wa)) ? one(sp.wa) : "";
  const sort = one(sp.sort) || "recent";
  // Old "?new=1" links now go to the dedicated Create lead page.
  if (one(sp.new) === "1") redirect("/crm/leads/new");

  const page = Math.max(1, Number(one(sp.page)) || 1);
  const mobile = /Mobi|Android|iPhone|iPad/i.test((await headers()).get("user-agent") ?? "");
  const filter = { q: term, stage, source, tag, domain, wa };
  const w = leadWhere(filter);
  const order = { recent: "l.created_at DESC", updated: "l.updated_at DESC", value: "l.value DESC", followup: "l.next_followup_at ASC NULLS LAST" }[sort] ?? "l.created_at DESC";

  const [leads, countRow, emailTemplates, domains, waTemplates, counts] = await Promise.all([
    q<Lead>(`${LEAD_SELECT} ${w.sql} ORDER BY ${order}, l.id DESC LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`, w.params),
    q<{ n: number }>(`SELECT count(*)::int AS n FROM crm_leads l ${w.sql}`, w.params),
    q<{ id: number; name: string; subject: string; body: string }>("SELECT id, name, subject, body FROM crm_templates WHERE channel = 'email' ORDER BY name"),
    listDomains(),
    q<{ id: number; name: string; body: string; domain: string }>("SELECT id, name, body, domain FROM crm_templates WHERE channel = 'whatsapp' ORDER BY lower(domain), name"),
    leadTabCounts(filter),
  ]);
  domains.sort((a, b) => a.domain.localeCompare(b.domain));
  const total = countRow[0]?.n ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtered = Boolean(term || stage || source || tag || domain || wa);

  return (
    <>
      <PageTitle
        title="Leads"
        sub={`${total.toLocaleString("en-IN")} ${filtered ? "matching" : "total"}${pages > 1 ? ` · page ${page} of ${pages}` : ""}`}
        actions={
          <>
            <Link href="/crm/domains" className="crm-btn crm-btn-ghost"><Shapes className="h-4 w-4" /> Domains</Link>
            <ImportCsv domains={domains.map((d) => d.domain)} />
            <Link href="/crm/leads/new" className="crm-btn crm-btn-primary"><UserPlus className="h-4 w-4" /> Create lead</Link>
            <a href="/crm/export" className="crm-btn crm-btn-ghost"><Download className="h-4 w-4" /> Export</a>
          </>
        }
      />

      <LeadsShell
        params={{ ...filter, sort: sort === "recent" ? "" : sort }}
        page={page}
        pages={pages}
        counts={counts}
        domains={domains.map((d) => ({ domain: d.domain, leads: d.leads }))}
      >
      {wa === "no" && (
        <p className="mb-3 text-sm text-[var(--crm-ink-2)]">Leads with no phone number, or marked “Not on WhatsApp”. Add a number with ✏️ and the lead moves to the WhatsApp tab.</p>
      )}
      {domain === NO_DOMAIN && (
        <p className="mb-3 text-sm text-[var(--crm-ink-2)]">These leads have no domain yet. Tap “+ Add domain” on one, or search (e.g. “fireworks”), select all matching and “Move to domain”.</p>
      )}

      {leads.length === 0 ? (
        <Empty>{filtered ? "No leads here." : "No leads yet — website enquiries will appear here automatically, or use “Create lead”."}</Empty>
      ) : (
        <>
          <LeadsTable
            key={`${page}-${term}-${stage}-${source}-${tag}-${domain}-${wa}-${sort}`}
            mobile={mobile}
            leads={leads.map((l) => ({
              id: l.id, name: l.name, business: l.business, domain: l.domain, email: l.email, phone: l.phone, service: l.service, source: l.source,
              stage: l.stage, value: l.value, tags: l.tags, agent_name: l.agent_name,
              next_followup_at: l.next_followup_at ? new Date(l.next_followup_at).toISOString() : null,
              created_at: new Date(l.created_at).toISOString(),
            }))}
            total={total}
            filter={filter}
            emailTemplates={emailTemplates}
            waTemplates={waTemplates}
            emailReady={channelStatus().email}
            domains={domains.map((d) => d.domain)}
          />
        </>
      )}
      </LeadsShell>
    </>
  );
}
