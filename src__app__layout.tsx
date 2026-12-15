import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import { RevealObserver } from "@/components/Reveal";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

// On Vercel the production address is filled in automatically; site.url is the fallback.
const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : site.url;

const description = `${site.name}, ${site.role.toLowerCase()}. Online stores, restaurant and studio websites, built to work on a phone and easy to run yourself.`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description,
  openGraph: { title: `${site.name} | ${site.role}`, description, type: "website", siteName: site.name, images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#eef0ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets the CSS hide scroll-in content only when JavaScript can reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
