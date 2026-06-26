import type { Metadata } from "next";
import { 
  Cormorant_Garamond, Playfair_Display, Cinzel, Lora, Montserrat,
  Inter, Lato, Open_Sans,
  Great_Vibes, Parisienne, Pinyon_Script 
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { EnvelopeIntro } from "@/components/effects/EnvelopeIntro";
import { THEMES } from "@/lib/themes";
import { assertThemesValid } from "@/lib/themeUtils";

// Runs during build (server module eval). Fails the build on duplicate or
// low-contrast themes so bad palettes never ship.
assertThemesValid(THEMES);

// Headings
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "500", "600"] });
const lora = Lora({ variable: "--font-lora", subsets: ["latin"], weight: ["400", "500", "600"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["300", "400", "500"] });

// Body
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["300", "400"] });
const openSans = Open_Sans({ variable: "--font-opensans", subsets: ["latin"] });

// Accents
const greatVibes = Great_Vibes({ variable: "--font-greatvibes", subsets: ["latin"], weight: ["400"] });
const parisienne = Parisienne({ variable: "--font-parisienne", subsets: ["latin"], weight: ["400"] });
const pinyonScript = Pinyon_Script({ variable: "--font-pinyon", subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  title: "Mateo & Sofia | Wedding Celebration",
  description: "Join us in celebrating the wedding of Mateo and Sofia on December 10, 2026 in Tagaytay, Philippines.",
  openGraph: {
    title: "Mateo & Sofia | Wedding Celebration",
    description: "Join us in celebrating the wedding of Mateo and Sofia on December 10, 2026 in Tagaytay, Philippines.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = `${cormorant.variable} ${playfair.variable} ${cinzel.variable} ${lora.variable} ${montserrat.variable} ${inter.variable} ${lato.variable} ${openSans.variable} ${greatVibes.variable} ${parisienne.variable} ${pinyonScript.variable}`;

  return (
    <html lang="en" className={`${fontVariables} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col font-body selection:bg-accent/30 selection:text-white">
        <ThemeProvider>
          <EnvelopeIntro />
          {children}
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
