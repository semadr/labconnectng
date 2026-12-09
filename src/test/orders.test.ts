import { describe, expect, it } from "vitest";
import { findPackage, stepIndex } from "@/lib/orders";

describe("order progress", () => {
  it("marks every step up to the current one as done", () => {
    expect(stepIndex("submitted")).toBe(0);
    expect(stepIndex("delivered")).toBe(3);
  });
  it("uses the real R-VaaS package prices", () => {
    expect(findPackage("one-paper")?.amount).toBe("₦35,000");
    expect(findPackage("two-papers")?.amount).toBe("₦60,000");
    expect(findPackage("growth")?.amount).toBe("₦100,000");
  });
});
