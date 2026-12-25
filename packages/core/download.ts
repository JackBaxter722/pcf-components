// Shared client-side file download: builds a temporary object URL and a hidden <a download>,
// clicks it, then cleans up. Works the same whether the control runs inside a model-driven
// iframe or a canvas app webview — no server round-trip needed.

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Give the browser a tick to pick up the download before the URL is revoked.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
