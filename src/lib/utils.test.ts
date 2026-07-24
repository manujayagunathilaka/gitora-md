import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn utility", () => {
  it("merges class names correctly", () => {
    expect(cn("px-2 py-1", "bg-red-500")).toBe("px-2 py-1 bg-red-500");
  });

  it("handles conditional class names", () => {
    expect(cn("px-2", false && "hidden", "py-1")).toBe("px-2 py-1");
  });

  it("overrides conflicting tailwind classes cleanly", () => {
    expect(cn("px-2 px-4", "text-red-500 text-blue-500")).toBe(
      "px-4 text-blue-500"
    );
  });
});
