import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CursorGlow from "@/components/CursorGlow";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hannajschaefer.com"),
  title: {
    default: "Hanna Schaefer | Technical Product & Project Manager",
    template: "%s | Hanna Schaefer",
  },
  description:
    "Hanna Schaefer leads complex digital products across e-commerce, integrations, user experience, and cross-functional delivery.",
  openGraph: {
    title: "Hanna Schaefer | Technical Product & Project Manager",
    description:
      "Complex problems. Clearer systems. Better digital products.",
    type: "website",
    images: [
      {
        url: "/images/hanna-hero.webp",
        width: 1600,
        height: 1000,
        alt: "Hanna Schaefer, Technical Product and Project Manager",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable} ${plexMono.variable}`}>
        <CursorGlow />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
