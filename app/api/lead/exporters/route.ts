import { randomUUID } from "node:crypto";
import { clientIp, json, overLimit, readBody } from "@/lib/audit-form/http";
import { UTM_KEYS } from "@/lib/audit-form/rules";
import { appendSheetRow, auditStorageProblem } from "@/lib/audit-form/server";
import { EXPORTER_COLUMNS, EXPORTER_SHEET, EXPORTER_TRAP, qualifyExporter, validateExporter } from "@/lib/exporter-form/rules";

export const dynamic = "force-dynamic";

const IP_LIMIT_PER_HOUR = 10;

const shortText = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const httpUrl = (value: unknown) => {
  const text = shortText(value, 2000);
  return /^https?:\/\//i.test(text) ? text : "";
};

// Export Growth Audit form on /exporters. Saved to its own Google Sheet (EXPORTERS_SHEET_WEBHOOK_URL). The bucket is
// decided here, not trusted from the browser.
export async function POST(request: Request) {
  const body = await readBody(request);
  if (!body) return json({ ok: false, error: "invalid_request" }, 400);

  const { data, errors } = validateExporter(body);
  if (!data) return json({ ok: false, error: "invalid_fields", fieldErrors: errors }, 422);

  // Honeypot: a hidden field people never fill. Nothing is saved; the answer looks like a success.
  if (shortText(body[EXPORTER_TRAP], 200)) return json({ ok: true, outcome: qualifyExporter(data) });

  if (overLimit(`exp:${clientIp(request)}`, IP_LIMIT_PER_HOUR, 60 * 60 * 1000)) return json({ ok: false, error: "rate_limited" }, 429);

  const problem = auditStorageProblem(EXPORTER_SHEET);
  if (problem) {
    console.error(`[exporter-form] Not configured: ${problem}`);
    return json({ ok: false, error: "unavailable", reason: problem }, 503);
  }

  const outcome = qualifyExporter(data);
  const utm = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const record: Record<string, string> = {
    ...data,
    ...Object.fromEntries(UTM_KEYS.map((key) => [key, shortText(utm[key], 300)])),
    submittedAt: new Date().toISOString(),
    id: randomUUID(),
    outcome,
    landingPageUrl: httpUrl(body.landingPageUrl) || httpUrl(request.headers.get("referer")),
  };

  try {
    await appendSheetRow(record, EXPORTER_COLUMNS, EXPORTER_SHEET);
  } catch (error) {
    const message = error instanceof Error ? `${error.name}: ${error.message}` : "unknown error";
    console.error("[exporter-form] Save failed:", message);
    const detail = message.replace(/https?:\/\/\S+/g, "[url]").slice(0, 240);
    return json({ ok: false, error: "save_failed", reason: "sheet_rejected", detail }, 502);
  }

  return json({ ok: true, leadId: record.id, outcome });
}
