import "server-only";
import { NO_WHATSAPP_TAG } from "./config";
import { q } from "./db";

export type LeadFilter = { q: string; stage: string; source: string; tag: string; domain?: string; wa?: string };

/** Numbers shown on the Leads tabs; they follow the search and the other filters. */
export async function leadTabCounts(f: LeadFilter) {
  const w = leadWhere({ ...f, domain: "", wa: "" });
  let inDomain = "true";
  if (f.domain && f.domain !== NO_DOMAIN) { w.params.push(f.domain.toLowerCase()); inDomain = `lower(l.domain) = $${w.params.length}`; }
  const rows = await q<TabCounts>(
    `SELECT count(*) FILTER (WHERE ${inDomain})::int AS all, count(*) FILTER (WHERE ${inDomain} AND NOT ${NO_WA_SQL})::int AS yes,
       count(*) FILTER (WHERE ${inDomain} AND ${NO_WA_SQL})::int AS no, count(*) FILTER (WHERE l.domain = '')::int AS nodomain
     FROM crm_leads l ${w.sql}`,
    w.params,
  );
  return rows[0];
}
export type TabCounts = { all: number; yes: number; no: number; nodomain: number };

/** URL value for leads with no domain set. */
export const NO_DOMAIN = "none";

/** Leads that can't be reached on WhatsApp: no number saved, or marked "Not on WhatsApp". */
export const NO_WA_SQL = `(l.phone = '' OR '${NO_WHATSAPP_TAG}' = ANY(l.tags))`;

/** WHERE clause for the Leads list — shared by the page and "select all matching" bulk actions. */
export function leadWhere(f: LeadFilter) {
  const where: string[] = [];
  const params: unknown[] = [];
  const term = f.q.trim();
  if (term) {
    params.push(`%${term.toLowerCase()}%`);
    where.push(`(lower(l.name) LIKE $${params.length} OR lower(l.business) LIKE $${params.length} OR lower(l.email) LIKE $${params.length} OR l.phone LIKE $${params.length})`);
  }
  if (f.stage) { params.push(f.stage); where.push(`l.stage = $${params.length}`); }
  if (f.source) { params.push(f.source); where.push(`l.source = $${params.length}`); }
  if (f.domain === NO_DOMAIN) where.push(`l.domain = ''`);
  else if (f.domain) { params.push(f.domain.toLowerCase()); where.push(`lower(l.domain) = $${params.length}`); }
  if (f.tag) { params.push(f.tag); where.push(`$${params.length} = ANY(l.tags)`); }
  if (f.wa === "no") where.push(NO_WA_SQL);
  else if (f.wa === "yes") where.push(`NOT ${NO_WA_SQL}`);
  return { sql: where.length ? `WHERE ${where.join(" AND ")}` : "", params };
}
