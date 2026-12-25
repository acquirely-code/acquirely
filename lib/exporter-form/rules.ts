// Export Growth Audit form on /exporters. Shared by the form and app/api/lead/exporters so both apply the same
// validation and the same fit rules. Safe to import from the browser.
import type { AuditOutcome } from "@/lib/audit-form/rules";

// "Current status" question, saved under the key `exporting`.
export const EXPORTING_OPTIONS = [
  "I am already exporting",
  "I have all the documentation to start exporting",
  "I am not ready to export",
] as const;
// This form's own ad spend ranges, budget question and answers; the other audit forms keep theirs in lib/audit-form/rules.ts.
export const EXPORTER_AD_SPEND_OPTIONS = ["Not running ads yet", "Under ₹1L", "₹1L+"] as const;
export const EXPORTER_BUDGET_QUESTION =
  "Our engagement starts at ₹75,000 + GST/month, plus your ad spend (starting from ₹50K). Does that work for you?";
export const EXPORTER_BUDGET_OPTIONS = ["Yes, that works once I have all the details", "Need to think about it", "Not right now"] as const;

export type ExporterFields = {
  company: string;
  product: string;
  exporting: string;
  adSpend: string;
  budget: string;
  name: string;
  role: string;
  email: string;
  phone: string;
};
export type ExporterFieldName = keyof ExporterFields;

// Sheet/CSV column order for the local CSV. The sheet's own order is set in scripts/exporters-sheet-webhook.gs.
export const EXPORTER_COLUMNS = [
  "submittedAt", "id", "outcome", "company", "product", "exporting", "adSpend", "budget",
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
  exporting: choice(EXPORTING_OPTIONS, "Please choose your current status."),
  adSpend: choice(EXPORTER_AD_SPEND_OPTIONS, "Please choose your current monthly ad spend."),
  budget: choice(EXPORTER_BUDGET_OPTIONS, "Please choose an answer."),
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

// Qualified if BOTH: already exporting or has all the documentation, and the budget answer is "Yes, that works once I
// have all the details". Nurture: anyone else. Nobody is rejected. Ad spend is saved but doesn't affect the bucket.
export function qualifyExporter(lead: Pick<ExporterFields, "exporting" | "budget">): AuditOutcome {
  const readyToExport = lead.exporting === EXPORTING_OPTIONS[0] || lead.exporting === EXPORTING_OPTIONS[1];
  return readyToExport && lead.budget === EXPORTER_BUDGET_OPTIONS[0] ? "qualified" : "nurture";
}

export const EXPORTER_SHEET = { sheetEnv: "EXPORTERS_SHEET_WEBHOOK_URL", localFile: ".data/exporter-leads.csv" };
// Spam trap: a hidden field people never see. A submission that fills it is answered "thanks" but not saved, so autofill
// must never touch it: keep the name meaningless ("company_fax" got filled for real visitors) and the field display:none.
export const EXPORTER_TRAP = "exp_ref";
export const EXPORTER_FORM_ID = "exporters_audit";
