import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const site = "https://portzon.vercel.app";
const title = "Rhey Christian Benzon — Junior Software Developer";
const description = "Information Systems graduate who builds web apps with Django, Laravel and React, and tests them against the requirements. Based in Bulacan, Philippines.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title, description,
  openGraph: { title, description, url: site, siteName: "BNZN.dev", type: "website" },
  twitter: { card: "summary", title, description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#121311" };

const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Rhey Christian Benzon", jobTitle: "Junior Software Developer", url: site,
  address: { "@type": "PostalAddress", addressRegion: "Bulacan", addressCountry: "PH" },
  sameAs: ["https://github.com/Agii26", "https://www.linkedin.com/in/rhey-christian-benzon-a28726279"],
};
const lensScript = `try{var l=new URLSearchParams(location.search).get("lens")==="verify"||location.hash==="#verify"?"verify":"build";document.documentElement.dataset.lens=l}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lens="build" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: lensScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
