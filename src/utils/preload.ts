import { allArtwork, profile, work } from "@/data";

/**
 * Every image used anywhere on the site (bundled locally from src/assets/) —
 * Info page, Work page, avatar and the full artwork gallery — deduped so
 * the first-visit loader can decode and warm them before the site is revealed.
 */
export function siteImageUrls(): string[] {
  const urls = [profile.avatar, profile.heroImage, work.heroImage, ...allArtwork.map((a) => a.src)].filter(
    (u): u is string => typeof u === "string" && u.length > 0
  );
  return [...new Set(urls)];
}

export type PreloadProgress = { loaded: number; total: number };

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const done = () => resolve();
    try {
      const img = new Image();
      img.decoding = "async";
      img.onload = done;
      img.onerror = done; // never block the site on a failed asset
      img.src = src;
      if (img.complete) done();
    } catch {
      done();
    }
  });
}

function fontsReady(): Promise<void> {
  try {
    const ready = (
      document as Document & {
        fonts?: { ready: Promise<unknown> };
      }
    ).fonts?.ready;
    if (ready) return ready.then(
      () => undefined,
      () => undefined
    );
  } catch {
    /* fonts API unavailable — ignore */
  }
  return Promise.resolve();
}

/**
 * Preloads the full website (all page images + fonts) before first paint.
 * Resolves once everything settles, with a minimum display time so the
 * loader reads properly, and a safety cap so it can never hang.
 */
export async function preloadSite(
  onProgress?: (p: PreloadProgress) => void,
  opts?: { minTime?: number; maxTime?: number }
): Promise<void> {
  const { minTime = 2200, maxTime = 10000 } = opts ?? {};
  const urls = siteImageUrls();
  const total = urls.length;
  let loaded = 0;
  onProgress?.({ loaded: 0, total });

  const tick = () => {
    loaded += 1;
    onProgress?.({ loaded, total });
  };

  const images = Promise.all(urls.map((src) => preloadImage(src).then(tick, tick))).then(
    () => undefined
  );
  const min = new Promise<void>((resolve) => window.setTimeout(resolve, minTime));
  const cap = new Promise<void>((resolve) => window.setTimeout(resolve, maxTime));

  await Promise.race([Promise.all([images, fontsReady(), min]).then(() => undefined), cap]);
}
