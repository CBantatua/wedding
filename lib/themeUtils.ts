// Pure color math + theme validation helpers.
// No React / Next imports so this can run at build time and in tests.

/** Minimum RGB distance (primary + accent) before two themes count as duplicates. */
export const MIN_THEME_DISTANCE = 30;

/** Minimum WCAG contrast ratio for body text on a surface (AA for large text / UI). */
export const MIN_CONTRAST = 4.5;

const HEX = /^#([0-9a-f]{6})$/i;

function rgb(hex: string): [number, number, number] {
  const m = HEX.exec(hex.trim());
  if (!m) throw new Error(`Invalid hex color: "${hex}" (expected #RRGGBB)`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** WCAG relative luminance of a hex color (0..1). */
export function luminance(hex: string): number {
  const channel = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = rgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG contrast ratio between two hex colors (1..21). */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Pick whichever of `light`/`dark` reads best on `bg`.
 * Use this instead of a fixed text color so text always blends with the surface.
 */
export function onColor(bg: string, light = "#FFFFFF", dark = "#111111"): string {
  return contrast(bg, light) >= contrast(bg, dark) ? light : dark;
}

/** Euclidean RGB distance between two hex colors. */
export function colorDist(a: string, b: string): number {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}

interface ThemeIdentity {
  readonly name: string;
  readonly primary: string;
  readonly accent: string;
  readonly background: string;
}

/** How visually distinct two themes are — identity is driven by primary + accent. */
export function themeDist(a: ThemeIdentity, b: ThemeIdentity): number {
  return colorDist(a.primary, b.primary) + colorDist(a.accent, b.accent);
}

/**
 * Returns a list of human-readable problems with a theme set:
 *  - near-duplicate themes (too close in primary + accent)
 *  - surfaces where derived text would fail WCAG contrast
 * Empty array = healthy.
 */
export function findThemeProblems(themes: readonly ThemeIdentity[]): string[] {
  const problems: string[] = [];

  for (let i = 0; i < themes.length; i++) {
    for (let j = i + 1; j < themes.length; j++) {
      const d = themeDist(themes[i], themes[j]);
      if (d < MIN_THEME_DISTANCE) {
        problems.push(
          `Near-duplicate themes: "${themes[i].name}" ≈ "${themes[j].name}" ` +
            `(distance ${d.toFixed(1)} < ${MIN_THEME_DISTANCE})`,
        );
      }
    }
  }

  for (const t of themes) {
    const onPrimary = contrast(onColor(t.primary), t.primary);
    if (onPrimary < MIN_CONTRAST) {
      problems.push(
        `"${t.name}": text on primary ${t.primary} only ${onPrimary.toFixed(2)}:1 ` +
          `(need ${MIN_CONTRAST}:1)`,
      );
    }
    const onBg = contrast(onColor(t.background), t.background);
    if (onBg < MIN_CONTRAST) {
      problems.push(
        `"${t.name}": text on background ${t.background} only ${onBg.toFixed(2)}:1 ` +
          `(need ${MIN_CONTRAST}:1)`,
      );
    }
  }

  return problems;
}

/** Throws if any theme is a near-duplicate or has unreadable text. Call at build time. */
export function assertThemesValid(themes: readonly ThemeIdentity[]): void {
  const problems = findThemeProblems(themes);
  if (problems.length > 0) {
    throw new Error(
      `Invalid THEMES (${problems.length}):\n  - ${problems.join("\n  - ")}`,
    );
  }
}
