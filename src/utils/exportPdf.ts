import hljsLightUrl from "highlight.js/styles/github.css?url";

export function exportPdf(): void {
  const appEl = document.querySelector(".app") as HTMLElement | null;
  const prevTheme = appEl?.getAttribute("data-theme");

  // Force GitHub theme for PDF
  if (appEl) {
    appEl.setAttribute("data-theme", "github");
  }

  const hljsLink = document.getElementById("hljs-theme") as HTMLLinkElement | null;
  const prevHref = hljsLink?.href;

  const restore = () => {
    if (appEl && prevTheme) {
      appEl.setAttribute("data-theme", prevTheme);
    }
    if (hljsLink && prevHref) {
      hljsLink.href = prevHref;
    }
  };

  // If already using the light style, just print
  if (!hljsLink || hljsLink.href === hljsLightUrl) {
    window.print();
    restore();
    return;
  }

  // Swap to light hljs style and wait for it to load before printing
  hljsLink.href = hljsLightUrl;
  hljsLink.onload = () => {
    hljsLink.onload = null;
    window.print();
    restore();
  };
}
