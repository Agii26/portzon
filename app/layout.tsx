import type { Metadata, Viewport } from "next";
import { Anton, Bodoni_Moda, Inter, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-serif" });
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-script" });

const site = "https://portzon.vercel.app";
const title = "Rhey Christian Benzon — Junior Software Developer";
const description = "Information Systems graduate who builds web apps with Django, Laravel and React, and tests them against the requirements. Based in Bulacan, Philippines.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title, description,
  openGraph: { title, description, url: site, siteName: "BNZN.dev", type: "website" },
  twitter: { card: "summary", title, description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ece9e2" };

const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Rhey Christian Benzon", jobTitle: "Junior Software Developer", url: site,
  address: { "@type": "PostalAddress", addressRegion: "Bulacan", addressCountry: "PH" },
  sameAs: ["https://github.com/Agii26", "https://www.linkedin.com/in/rhey-christian-benzon-a28726279"],
};
const lensScript = `try{var l=new URLSearchParams(location.search).get("lens")==="verify"||location.hash==="#verify"?"verify":"build";document.documentElement.dataset.lens=l}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lens="build" className={`${sans.variable} ${serif.variable} ${display.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: lensScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
