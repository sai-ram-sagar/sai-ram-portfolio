/**
 * Measured, not claimed: Lighthouse 12 against the production build (vite preview, localhost),
 * run on 4 Dec 2026. Re-run it and update these when the site changes. Local runs leave out
 * network latency and hosting, so treat them as a floor for the code itself, not a CDN result.
 */
export const quality = {
  measured: "Lighthouse 12, production build, 4 Dec 2026",
  runs: [
    { device: "Desktop", scores: [97, 96, 96, 100], lcp: "0.9 s", tbt: "0 ms", cls: "0" },
    { device: "Mobile", scores: [79, 96, 96, 100], lcp: "4.2 s", tbt: "110 ms", cls: "0" },
  ],
  labels: ["Performance", "Accessibility", "Best practices", "SEO"],
  facts: [
    "437 KiB on first load; sections and 3D scenes load as separate chunks",
    "Skeletons and stand-in images instead of layout jumps",
    "Reduced-motion respected; skip link and keyboard focus styles",
  ],
};
