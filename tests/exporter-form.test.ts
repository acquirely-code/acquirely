import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/lead/exporters/route";
import { EXPORTER_BUDGET_OPTIONS, EXPORTER_TRAP, EXPORTING_OPTIONS, qualifyExporter, validateExporter } from "@/lib/exporter-form/rules";

const appendSheetRow = vi.hoisted(() => vi.fn());
vi.mock("@/lib/audit-form/server", () => ({ appendSheetRow, auditStorageProblem: () => null }));

const valid = {
  company: "Shree Castings Pvt Ltd",
  product: "Engineering castings",
  exporting: "I am already exporting",
  adSpend: "Under ₹1L",
  budget: "Need to think about it",
  name: "Asha Mehta",
  role: "Export Manager",
  email: "Asha@Example.com",
  phone: "",
};

describe("validateExporter", () => {
  it("accepts a complete lead and lowercases the email", () => {
    const { data, errors } = validateExporter(valid);
    expect(errors).toEqual({});
    expect(data?.email).toBe("asha@example.com");
  });

  it("allows a blank phone", () => {
    expect(validateExporter({ ...valid, phone: "" }).data).not.toBeNull();
  });

  it("rejects unknown options, a bad email and a bad phone", () => {
    const { data, errors } = validateExporter({ ...valid, email: "nope", phone: "abc", exporting: "Maybe" });
    expect(data).toBeNull();
    expect(Object.keys(errors).sort()).toEqual(["email", "exporting", "phone"]);
  });

  it("requires ad spend and the budget answer, from the listed options", () => {
    const { errors } = validateExporter({ ...valid, adSpend: "₹5L+", budget: "Maybe" });
    expect(Object.keys(errors).sort()).toEqual(["adSpend", "budget"]);
  });

  it("accepts an international phone number", () => {
    expect(validateExporter({ ...valid, phone: "+971 (50) 123-4567" }).data).not.toBeNull();
  });
});

describe("qualifyExporter", () => {
  const [exporting, documented, notReady] = EXPORTING_OPTIONS;
  const [yes, thinking, notNow] = EXPORTER_BUDGET_OPTIONS;
  it.each([
    [exporting, yes, "qualified"],
    [documented, yes, "qualified"],
    [notReady, yes, "nurture"],
    [exporting, thinking, "nurture"],
    [documented, thinking, "nurture"],
    [notReady, thinking, "nurture"],
    [exporting, notNow, "nurture"],
    [documented, notNow, "nurture"],
    [notReady, notNow, "nurture"],
  ])("%s + %s: %s", (status, budget, outcome) => {
    expect(qualifyExporter({ exporting: status, budget })).toBe(outcome);
  });
});

describe("POST /api/lead/exporters", () => {
  const post = async (body: object) =>
    (await POST(new Request("https://acquirely.in/api/lead/exporters", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }))).json();
  const lead = { ...valid, budget: EXPORTER_BUDGET_OPTIONS[0] };
  beforeEach(() => appendSheetRow.mockReset());

  it("saves a lead and returns its ID, which the Meta events need", async () => {
    expect(await post({ ...lead, [EXPORTER_TRAP]: "" })).toMatchObject({ ok: true, outcome: "qualified", leadId: expect.any(String) });
    expect(appendSheetRow).toHaveBeenCalledOnce();
  });
  it("still saves when a cached page's autofilled company_fax arrives", async () => {
    expect(await post({ ...lead, company_fax: "Acme" })).toHaveProperty("leadId");
    expect(appendSheetRow).toHaveBeenCalledOnce();
  });
  it("drops a submission that fills the spam trap", async () => {
    expect(await post({ ...lead, [EXPORTER_TRAP]: "x" })).toEqual({ ok: true, outcome: "qualified" });
    expect(appendSheetRow).not.toHaveBeenCalled();
  });
});
