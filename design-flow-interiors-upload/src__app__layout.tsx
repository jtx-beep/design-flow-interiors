import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cinzel, Instrument_Serif, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { Cursor } from "@/components/Cursor";
import { site } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-cinzel", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${site.name} | Interior Design Studio, Lagos`, template: `%s | ${site.name}` },
  description: "Design Flow designs calm, characterful homes in Lagos: full interior design, space planning, lighting, kitchens and design & build.",
  // Demonstration brand: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f2ebe1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${instrument.variable} ${manrope.variable} ${cinzel.variable}`}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only z-[60] rounded bg-espresso px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* Turns on scroll-reveal styles only when JavaScript runs, so content is never hidden without it */}
        <Script id="motion-flag" strategy="beforeInteractive">{"document.documentElement.classList.add('motion')"}</Script>
        <Motion />
        <Cursor />
      </body>
    </html>
  );
}
