/**
 * Triggers a browser download of the given Markdown text as a file (defaulting to README.md).
 * Revokes the object URL asynchronously after a short safe delay.
 */
export function downloadMarkdownFile(
  content: string,
  filename: string = "README.md"
): boolean {
  if (typeof content !== "string" || typeof window === "undefined") {
    return false;
  }

  try {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Revoke object URL after short delay to allow browser to finish initiating download
    setTimeout(() => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore revocation errors if window unloaded
      }
    }, 1000);

    return true;
  } catch {
    return false;
  }
}
