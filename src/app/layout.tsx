import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { SiteChrome } from "@/components/site-chrome";
import { SITE_NAME, SITE_URL, SOCIALS, tagline } from "@/lib/site";
import { THEME_KEY, darkTheme, lightTheme, themeCss } from "@/lib/themes";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const ogImage = { url: "/og", width: 1200, height: 630, alt: "avan's portfolio" };

// A function, not a constant, so the age in the tagline is recomputed whenever pages refresh.
export const generateMetadata = (): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: "avan", template: "%s" },
  description: tagline(),
  applicationName: SITE_NAME,
  authors: [{ name: "avan sear", url: SITE_URL }],
  creator: "avan sear",
  keywords: ["avan sear", "avansear", "vishruth siddi", "product designer", "ux designer", "ux research", "portfolio", "university of michigan"],
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss" } },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favi.png", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favi.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "i'm avan",
    description: tagline(),
    siteName: "avan's portfolio",
    url: SITE_URL,
    locale: "en_US",
    type: "website",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: "i'm avan", description: tagline(), images: [ogImage.url] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
});

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

// Tells search engines who the site is about (shows up as a knowledge panel / sitelinks).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: "avan's portfolio", inLanguage: "en" },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#avan`,
      name: "avan sear",
      alternateName: ["avansear", "vishruth siddi"],
      url: SITE_URL,
      image: `${SITE_URL}/logo.png`,
      jobTitle: "product designer",
      sameAs: SOCIALS.map((s) => s.href),
    },
  ],
};

// Runs before paint so a saved theme applies without a flash.
// A theme picked on this device wins. Until then, follow the device's light/dark setting (live, if it changes).
const themeInit = `try{var k=${JSON.stringify(THEME_KEY)},d=document.documentElement,m=matchMedia("(prefers-color-scheme: light)"),t=localStorage.getItem(k);function f(){d.dataset.theme=m.matches?${JSON.stringify(lightTheme)}:${JSON.stringify(darkTheme)}}if(t)d.dataset.theme=t;else{f();m.addEventListener("change",function(){if(!localStorage.getItem(k))f()})}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        {/* a plain script on purpose: it has to run before the first paint so a saved theme never flashes */}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {process.env.RYBBIT_SITE_ID && (
          <Script src="https://app.rybbit.io/api/script.js" data-site-id={process.env.RYBBIT_SITE_ID} strategy="afterInteractive" />
        )}
      </head>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <SiteChrome part="navbar">
          <Navbar />
        </SiteChrome>
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteChrome part="footer">
          <Footer />
        </SiteChrome>
        {process.env.VERCEL === "1" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
