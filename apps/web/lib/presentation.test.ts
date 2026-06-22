import { describe, expect, it } from "vitest";

import { claimStatusLabel, classificationClasses, currency, humanize, riskClasses } from "./presentation";

describe("presentation helpers", () => {
  it("humanizes enum values", () => {
    expect(humanize("LIKELY_DEEPFAKE")).toBe("Likely Deepfake");
  });

  it("formats Australian currency", () => {
    expect(currency(12000)).toContain("12,000");
  });

  it("keeps claim outcome framed as insurer review", () => {
    expect(claimStatusLabel("ELIGIBLE_FOR_REVIEW")).toBe("Eligible for insurer review");
  });

  it("has presentation classes for every required classification", () => {
    expect(classificationClasses("AUTHENTIC")).toContain("emerald");
    expect(classificationClasses("UNAUTHORIZED_REUPLOAD")).toContain("amber");
    expect(classificationClasses("SUSPICIOUS")).toContain("violet");
    expect(classificationClasses("LIKELY_DEEPFAKE")).toContain("red");
  });

  it("has presentation classes for every required risk level", () => {
    expect(riskClasses("LOW")).toContain("emerald");
    expect(riskClasses("MEDIUM")).toContain("amber");
    expect(riskClasses("HIGH")).toContain("orange");
    expect(riskClasses("CRITICAL")).toContain("red");
  });
});
