import { describe, expect, it } from "vitest";

import { currency, humanize } from "./presentation";

describe("presentation helpers", () => {
  it("humanizes enum values", () => {
    expect(humanize("LIKELY_DEEPFAKE")).toBe("Likely Deepfake");
  });

  it("formats Australian currency", () => {
    expect(currency(12000)).toContain("12,000");
  });
});
