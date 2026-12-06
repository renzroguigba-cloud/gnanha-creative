import { describe, expect, it } from "vitest";
import { projectBriefSchema, recommendedService, recommendationSchema } from "@/lib/recommendation";

describe("Project recommendations", () => {
  it("requires a meaningful bounded project description", () => {
    expect(projectBriefSchema.safeParse({ brief: "Bonjour" }).success).toBe(false);
    expect(projectBriefSchema.safeParse({ brief: "Je souhaite présenter mes reportages photo." }).success).toBe(true);
    expect(projectBriefSchema.safeParse({ brief: "a".repeat(2001) }).success).toBe(false);
  });
  it.each([[0, "180 € – 1 000 €"], [1, "150 € – 1 000 €"], [2, "250 € – 2 000 €"]] as const)("uses the existing price for offer %s", (index, price) => {
    expect(recommendedService(index)?.price).toBe(price);
  });
  it("never turns an unsupported model choice into an available service", () => {
    expect(recommendedService(-1)).toBeNull();
    expect(recommendedService(3)).toBeNull();
    expect(recommendationSchema.safeParse({ serviceIndex: 3, reason: "Autre", questions: [] }).success).toBe(false);
  });
});