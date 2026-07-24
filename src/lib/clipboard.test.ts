import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { copyToClipboard } from "./clipboard";

describe("copyToClipboard", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses navigator.clipboard when available and returns true", async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    const result = await copyToClipboard("# My README");
    expect(writeTextMock).toHaveBeenCalledWith("# My README");
    expect(result).toBe(true);
  });

  it("uses fallback textarea when navigator.clipboard is absent", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });

    const execCommandMock = vi.fn().mockReturnValue(true);
    document.execCommand = execCommandMock;

    const result = await copyToClipboard("# Fallback README");
    expect(execCommandMock).toHaveBeenCalledWith("copy");
    expect(result).toBe(true);
  });

  it("returns false if copy throws an error", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: vi.fn().mockRejectedValue(new Error("Permission denied")),
      },
      configurable: true,
    });

    const result = await copyToClipboard("# Error test");
    expect(result).toBe(false);
  });
});
