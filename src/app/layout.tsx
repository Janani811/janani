import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

import { Analytics } from "../components/Analytics";
import { profile } from "../constants/constants";
import { GOOGLE_SITE_VERIFICATION, SITE_URL } from "../lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--text" });

const title = `${profile.name} | ${profile.role}`;
const description =
  "Janani Gopal is a Senior Full Stack Developer building web apps and APIs with React, Next.js, TypeScript, NestJS and GraphQL. See projects, experience and artwork.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, url: SITE_URL, siteName: profile.name, type: "website", locale: "en_IN", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }] },
  // lets search results show the artwork large
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: { google: GOOGLE_SITE_VERIFICATION || undefined },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#0a042a", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
