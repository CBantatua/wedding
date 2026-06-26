// Theme palette data. Pure (no React) so it is importable at build time.
// Body text color is NOT stored here — it is derived per surface via onColor()
// so text always contrasts with whatever it sits on. See components/ThemeProvider.tsx.

export interface Theme {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  muted: string;
  fontHeading: string;
  fontBody: string;
  fontAccent: string;
}

export const THEMES: Theme[] = [
  {
    name: "⭐ Modern Navy Luxury",
    primary: "#071A35",
    secondary: "#0D2B52",
    accent: "#D4AF37",
    background: "#FFFFFF",
    muted: "#C8D0DD",
    fontHeading: "var(--font-cormorant)",
    fontBody: "var(--font-inter)",
    fontAccent: "var(--font-greatvibes)",
  },
  {
    // Was a near-duplicate of "Modern Navy Luxury" (same navy + same gold).
    // Repurposed to a distinct aubergine palette to keep 12 unique options.
    name: "Aubergine & Antique Gold",
    primary: "#2E1A47",
    secondary: "#43285F",
    accent: "#C0A062",
    background: "#F6F2F8",
    muted: "#9B86B0",
    fontHeading: "var(--font-playfair)",
    fontBody: "var(--font-lato)",
    fontAccent: "var(--font-parisienne)",
  },
  {
    name: "Emerald & Gold",
    primary: "#0F4C4C",
    secondary: "#0A2F2F",
    accent: "#C9A227",
    background: "#F7F4ED",
    muted: "#C5D0C6",
    fontHeading: "var(--font-cinzel)",
    fontBody: "var(--font-lato)",
    fontAccent: "var(--font-pinyon)",
  },
  {
    name: "Sage Green & Beige",
    primary: "#687864",
    secondary: "#A8B5A2",
    accent: "#B08D57",
    background: "#F4EEE6",
    muted: "#DDD2C1",
    fontHeading: "var(--font-montserrat)",
    fontBody: "var(--font-inter)",
    fontAccent: "var(--font-pinyon)",
  },
  {
    name: "Black & Warm Gold",
    primary: "#111111",
    secondary: "#242424",
    accent: "#D4AF37",
    background: "#FAFAFA",
    muted: "#6D6D6D",
    fontHeading: "var(--font-playfair)",
    fontBody: "var(--font-inter)",
    fontAccent: "var(--font-parisienne)",
  },
  {
    name: "Dusty Blue & Silver",
    primary: "#1C3557",
    secondary: "#445C73",
    accent: "#C9D1D9",
    background: "#F7F8FA",
    muted: "#5B7C99",
    fontHeading: "var(--font-lora)",
    fontBody: "var(--font-opensans)",
    fontAccent: "var(--font-greatvibes)",
  },
  {
    name: "Terracotta & Cream",
    primary: "#5D4037",
    secondary: "#A95A44",
    accent: "#C96A4A",
    background: "#F8F4EF",
    muted: "#E9DDCF",
    fontHeading: "var(--font-lora)",
    fontBody: "var(--font-lato)",
    fontAccent: "var(--font-pinyon)",
  },
  {
    name: "Burgundy & Rose Gold",
    primary: "#6E1F33",
    secondary: "#4D1220",
    accent: "#D8A39D",
    background: "#F5E5E2",
    muted: "#FAF7F2",
    fontHeading: "var(--font-playfair)",
    fontBody: "var(--font-lato)",
    fontAccent: "var(--font-parisienne)",
  },
  {
    name: "Navy & Copper",
    primary: "#0B1F3A",
    secondary: "#30475E",
    accent: "#B87333",
    background: "#F6F3EE",
    muted: "#9098A2",
    fontHeading: "var(--font-montserrat)",
    fontBody: "var(--font-inter)",
    fontAccent: "var(--font-greatvibes)",
  },
  {
    name: "Mocha & Ivory",
    primary: "#4E342E",
    secondary: "#7B5E57",
    accent: "#BFA89E",
    background: "#FAF7F3",
    muted: "#A1887F",
    fontHeading: "var(--font-cormorant)",
    fontBody: "var(--font-opensans)",
    fontAccent: "var(--font-pinyon)",
  },
  {
    name: "Coastal Blue",
    primary: "#12355B",
    secondary: "#2F5D8C",
    accent: "#C8A24F",
    background: "#FFFFFF",
    muted: "#D8E6F2",
    fontHeading: "var(--font-lora)",
    fontBody: "var(--font-lato)",
    fontAccent: "var(--font-greatvibes)",
  },
  {
    name: "Olive & Champagne",
    primary: "#3A4A34",
    secondary: "#5F6F52",
    accent: "#D9C7A3",
    background: "#F6F2EB",
    muted: "#7B8B6F",
    fontHeading: "var(--font-cinzel)",
    fontBody: "var(--font-inter)",
    fontAccent: "var(--font-parisienne)",
  },
];
