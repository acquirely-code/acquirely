// Export Growth Audit form on /exporters. Shared by the form and app/api/lead/exporters so both apply the same
// validation and the same fit rules. Safe to import from the browser.
import type { AuditOutcome } from "@/lib/audit-form/rules";

export const EXPORTING_OPTIONS = ["Yes", "No"] as const;
export const TURNOVER_OPTIONS = ["Below ₹2 crore", "₹2–5 crore", "₹5–20 crore", "Above ₹20 crore"] as const;
export const PACKAGE_OPTIONS = ["", "Lead Engine", "Growth Engine", "Done-For-You Engine"] as const;

export type ExporterFields = {
  company: string;
  product: string;
  exporting: string;
  turnover: string;
  markets: string;
  package: string;
  name: string;
  role: string;
  email: string;
  phone: string;
};
export type ExporterFieldName = keyof ExporterFields;

// Sheet/CSV column order for the local CSV. The sheet's own order is set in scripts/exporters-sheet-webhook.gs.
export const EXPORTER_COLUMNS = [
  "submittedAt", "id", "outcome", "company", "product", "exporting", "turnover", "markets", "package",
  "name", "role", "email", "phone", "landingPageUrl",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_RE = /[\u0000-\u001f\u007f]/;
const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const text = (min: number, max: number, message: string) => (v: unknown) => {
  const s = str(v);
  return s.length >= min && s.length <= max && !CONTROL_RE.test(s) ? undefined : message;
};
const choice = (options: readonly string[], message: string) => (v: unknown) => (options.includes(str(v)) ? undefined : message);

const rules: { [K in ExporterFieldName]: (value: unknown) => string | undefined } = {
  company: text(2, 160, "Please enter your company name."),
  product: text(2, 160, "Please enter your product category."),
  exporting: choice(EXPORTING_OPTIONS, "Please choose an answer."),
  turnover: choice(TURNOVER_OPTIONS, "Please choose your annual turnover."),
  markets: text(0, 250, "Please keep target markets under 250 characters."),
  package: choice(PACKAGE_OPTIONS, "Please choose a package."),
  name: text(2, 160, "Please enter your full name."),
  role: text(2, 120, "Please enter your role."),
  email: (v) => {
    const s = str(v);
    return s.length <= 254 && EMAIL_RE.test(s) ? undefined : "Enter a valid email address.";
  },
  // Optional. Digits, spaces and + ( ) - only, 6 to 15 digits.
  phone: (v) => {
    const s = str(v);
    if (!s) return undefined;
    const digits = s.replace(/\D/g, "").length;
    return s.length <= 35 && /^[+\d\s()-]+$/.test(s) && digits >= 6 && digits <= 15 ? undefined : "Enter a valid phone number, or leave it blank.";
  },
};

export const EXPORTER_FIELD_ORDER = Object.keys(rules) as ExporterFieldName[];

export function validateExporter(input: Record<string, unknown>): { data: ExporterFields | null; errors: Partial<Record<ExporterFieldName, string>> } {
  const errors: Partial<Record<ExporterFieldName, string>> = {};
  for (const name of EXPORTER_FIELD_ORDER) {
    const error = rules[name](input[name]);
    if (error) errors[name] = error;
  }
  if (Object.keys(errors).length) return { data: null, errors };
  const data = Object.fromEntries(EXPORTER_FIELD_ORDER.map((name) => [name, str(input[name])])) as ExporterFields;
  data.email = data.email.toLowerCase();
  return { data, errors };
}

// Who the audit is for: ₹2 crore+ turnover and existing export activity.
// Rejected: turnover "Below ₹2 crore". Qualified: ₹2 crore+ and currently exporting. Nurture: ₹2 crore+, not exporting yet.
export function qualifyExporter(lead: Pick<ExporterFields, "exporting" | "turnover">): AuditOutcome {
  if (lead.turnover === "Below ₹2 crore") return "rejected";
  return lead.exporting === "Yes" ? "qualified" : "nurture";
}

export const EXPORTER_SHEET = { sheetEnv: "EXPORTERS_SHEET_WEBHOOK_URL", localFile: ".data/exporter-leads.csv" };
export const EXPORTER_FORM_ID = "exporters_audit";
