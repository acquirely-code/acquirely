import { randomUUID } from "node:crypto";
import { clientIp, json, overLimit, readBody } from "@/lib/audit-form/http";
import { AUDIT_TRAP, rulesetFor, UTM_KEYS, validateAudit } from "@/lib/audit-form/rules";
import { auditStorageProblem, saveAuditLead, type AuditRecord } from "@/lib/audit-form/server";
import { sendAuditCapiEvents } from "@/lib/audit-form/meta-capi";

export const dynamic = "force-dynamic";

const IP_LIMIT_PER_HOUR = 10;

const shortText = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const httpUrl = (value: unknown) => {
  const text = shortText(value, 2000);
  return /^https?:\/\//i.test(text) ? text : "";
};

// Lead Quality Audit application (/done-for-you, /lead-gen) and the homepage Funnel Review Call. body.ruleset picks the qualify rules. The outcome is decided here, not trusted from the browser.
export async function POST(request: Request) {
  const body = await readBody(request);
  if (!body) return json({ ok: false, error: "invalid_request" }, 400);

  const ruleset = rulesetFor(body.ruleset);
  const { qualify: qualifyAudit, skip } = ruleset;
  const { data, errors } = validateAudit(body, skip);
  if (!data) return json({ ok: false, error: "invalid_fields", fieldErrors: errors }, 422);

  // Honeypot: a hidden field people never fill. Nothing is saved or tracked (no leadId), but the answer still
  // carries the real bucket: browser/password-manager autofill can fill it for a real person, and a qualified
  // visitor must still reach the booking page.
  if (shortText(body[AUDIT_TRAP], 200)) return json({ ok: true, outcome: qualifyAudit(data) });

  if (overLimit(`ip:${clientIp(request)}`, IP_LIMIT_PER_HOUR, 60 * 60 * 1000)) return json({ ok: false, error: "rate_limited" }, 429);

  const outcome = qualifyAudit(data);
  const utmInput = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const record: AuditRecord = {
    ...data,
    ...(Object.fromEntries(UTM_KEYS.map((key) => [key, shortText(utmInput[key], 300)])) as Record<(typeof UTM_KEYS)[number], string>),
    submittedAt: new Date().toISOString(),
    id: randomUUID(),
    outcome,
    landingPageUrl: httpUrl(body.landingPageUrl) || httpUrl(request.headers.get("referer")),
  };

  // If the lead can't be saved, the answer still carries the bucket, so a qualified visitor can go on to book
  // (Zoho Bookings records them). Nothing is tracked for an unsaved lead.
  const problem = auditStorageProblem(ruleset);
  if (problem) {
    console.error(`[audit-form] Not configured: ${problem}`);
    return json({ ok: false, error: "unavailable", reason: problem, outcome }, 503);
  }

  try {
    await saveAuditLead(record, ruleset);
  } catch (error) {
    const message = error instanceof Error ? `${error.name}: ${error.message}` : "unknown error";
    console.error("[audit-form] Save failed:", message);
    // A short, URL-free diagnostic so a hosting problem can be read from the browser console without server logs.
    const detail = message.replace(/https?:\/\/\S+/g, "[url]").slice(0, 240);
    return json({ ok: false, error: "save_failed", reason: "sheet_rejected", detail, outcome }, 502);
  }

  // Only after a successful save. The browser fires the same events with the same event IDs once this returns.
  await sendAuditCapiEvents({
    leadId: record.id,
    outcome,
    lead: data,
    landingPageUrl: record.landingPageUrl,
    ip: clientIp(request),
    userAgent: shortText(request.headers.get("user-agent"), 500),
    cookieHeader: request.headers.get("cookie"),
  });

  return json({ ok: true, leadId: record.id, outcome });
}
