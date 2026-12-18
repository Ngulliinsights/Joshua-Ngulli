import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { profile, SITE_URL } from "@/data/portfolio";
import { siteGraph, siteName } from "@/lib/schema";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: profile.seoTitle, template: `%s | ${siteName}` },
  description: profile.description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName,
    title: profile.seoTitle,
    description: profile.description,
    locale: "en_KE",
  },
  twitter: { card: "summary_large_image", title: profile.seoTitle, description: profile.description },
};

export const viewport: Viewport = {
  themeColor: "#0C0B0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd data={siteGraph()} />
        {children}
      </body>
    </html>
  );
}
