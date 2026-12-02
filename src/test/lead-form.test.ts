import { describe, expect, it } from "vitest";

import { emptyLead, validateLead } from "@/lib/lead-form";

const valid = {
  name: "Иван",
  phone: "+7 (900) 000-00-00",
  objectType: "Склад",
  comment: "",
  consent: true,
};

describe("validateLead", () => {
  it("accepts a filled form without a comment", () => {
    expect(validateLead(valid)).toEqual({});
  });

  it("requires name, phone, object type and consent", () => {
    expect(Object.keys(validateLead(emptyLead)).sort()).toEqual(
      ["consent", "name", "objectType", "phone"].sort(),
    );
  });

  it("rejects a phone that is too short or has letters", () => {
    expect(validateLead({ ...valid, phone: "12345" }).phone).toBeDefined();
    expect(validateLead({ ...valid, phone: "позвоните мне" }).phone).toBeDefined();
  });

  it("rejects a missing consent even when the rest is valid", () => {
    expect(validateLead({ ...valid, consent: false })).toEqual({
      consent: expect.any(String),
    });
  });
});
