import hljsLightUrl from "highlight.js/styles/github.css?url";

export function exportPdf(): void {
  const hljsLink = document.getElementById("hljs-theme") as HTMLLinkElement | null;
  const prevHref = hljsLink?.href;

  if (hljsLink) {
    hljsLink.href = hljsLightUrl;
  }

  window.print();

  if (hljsLink && prevHref) {
    hljsLink.href = prevHref;
  }
}
