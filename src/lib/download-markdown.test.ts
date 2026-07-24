import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { downloadMarkdownFile } from "./download-markdown";

describe("downloadMarkdownFile", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("creates Blob, object URL, triggers link click, and revokes URL after delay", () => {
    const createObjectURLMock = vi.fn().mockReturnValue("blob:http://localhost/fake-uuid");
    const revokeObjectURLMock = vi.fn();

    global.URL.createObjectURL = createObjectURLMock;
    global.URL.revokeObjectURL = revokeObjectURLMock;

    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    const result = downloadMarkdownFile("# Header Test", "README.md");

    expect(result).toBe(true);
    expect(createObjectURLMock).toHaveBeenCalled();
    expect(clickSpy).toHaveBeenCalled();
    expect(revokeObjectURLMock).not.toHaveBeenCalled();

    // Advance timer to trigger delayed revocation
    vi.advanceTimersByTime(1000);
    expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:http://localhost/fake-uuid");
  });
});
