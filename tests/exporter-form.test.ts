import { describe, expect, it } from "vitest";
import { qualifyExporter, validateExporter } from "@/lib/exporter-form/rules";

const valid = {
  company: "Shree Castings Pvt Ltd",
  product: "Engineering castings",
  exporting: "Yes",
  turnover: "₹5–20 crore",
  markets: "UAE, Germany",
  package: "",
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

  it("allows the optional fields to be blank", () => {
    expect(validateExporter({ ...valid, markets: "", package: "", phone: "" }).data).not.toBeNull();
  });

  it("rejects unknown options, a bad email and a bad phone", () => {
    const { data, errors } = validateExporter({ ...valid, turnover: "₹100 crore", email: "nope", phone: "abc", package: "Gold" });
    expect(data).toBeNull();
    expect(Object.keys(errors).sort()).toEqual(["email", "package", "phone", "turnover"]);
  });

  it("accepts an international phone number", () => {
    expect(validateExporter({ ...valid, phone: "+971 (50) 123-4567" }).data).not.toBeNull();
  });
});

describe("qualifyExporter", () => {
  it("rejects turnover below ₹2 crore", () => {
    expect(qualifyExporter({ exporting: "Yes", turnover: "Below ₹2 crore" })).toBe("rejected");
  });
  it("qualifies ₹2 crore+ exporters", () => {
    expect(qualifyExporter({ exporting: "Yes", turnover: "₹2–5 crore" })).toBe("qualified");
  });
  it("nurtures ₹2 crore+ businesses not exporting yet", () => {
    expect(qualifyExporter({ exporting: "No", turnover: "Above ₹20 crore" })).toBe("nurture");
  });
});
