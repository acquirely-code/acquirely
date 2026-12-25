import { describe, expect, it } from "vitest";
import { EXPORTER_BUDGET_OPTIONS, EXPORTING_OPTIONS, qualifyExporter, validateExporter } from "@/lib/exporter-form/rules";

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
