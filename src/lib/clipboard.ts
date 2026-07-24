/**
 * Copies the given text string to the system clipboard.
 * Returns true if successful, false otherwise.
 * Does NOT log copied content.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof text !== "string") return false;

  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for environments where navigator.clipboard is not available
    if (typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();

      const successful = document.execCommand("copy");
      document.body.removeChild(textarea);
      return successful;
    }

    return false;
  } catch {
    return false;
  }
}
