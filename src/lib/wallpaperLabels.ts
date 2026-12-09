// Truthful per-wallpaper labels derived from the entry's real pixel dimensions.
// Shared by /wallpapers/ (index) and /wallpapers/[slug]/ so no page hard-codes
// a resolution or aspect claim.
import type { Wallpaper } from '../data/wallpapers';

/** "4K" only for 3840-wide-or-wider files; everything smaller is "HD". */
export function resolutionLabel(w: Pick<Wallpaper, 'width'>): string {
  return w.width >= 3840 ? '4K' : 'HD';
}

/**
 * Named aspect when width/height matches it within 2% (generator providers emit
 * nominal 16:9 as 7:4, e.g. 1344×768 or 1792×1024); otherwise the exact "W×H".
 * Named ratios are >6% apart, so the tolerance never overlaps two labels.
 */
export function aspectLabel(w: Pick<Wallpaper, 'width' | 'height'>): string {
  const ratio = w.width / w.height;
  const named: [number, string][] = [[16 / 9, '16:9'], [16 / 10, '16:10'], [3 / 2, '3:2']];
  for (const [r, label] of named) {
    if (Math.abs(ratio - r) / r < 0.02) return label;
  }
  return `${w.width}×${w.height}`;
}

/** seoTitle with any "4K" wording removed when the file is not actually 4K. */
export function truthfulHeading(w: Wallpaper): string {
  if (w.width >= 3840) return w.seoTitle;
  return w.seoTitle.replace(/\s*\b4K\b\s*/gi, ' ').replace(/\s{2,}/g, ' ').trim();
}
