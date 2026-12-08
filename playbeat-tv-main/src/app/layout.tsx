import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SITE_NAME, SITE_URL, OG_IMAGE, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/stream/json-ld";
import { ConsentBanner } from "@/components/stream/consent-banner";
import { ADSENSE_CLIENT } from "@/lib/ads";

/* NEXA-style: self-hosted Mona Sans variable (build-safe, no runtime fetch) */
const monaSans = localFont({
  src: "./fonts/mona-sans-var.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* restores the visitor's chosen accent before paint (no FOUC) */
const THEME_INIT = `try{var t=localStorage.getItem("pb-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

/* Google Consent Mode v2 — defaults must be pushed BEFORE any Google tag
   (adsbygoogle.js reads the consent commands from dataLayer). A choice
   stored by the consent banner is restored here so returning visitors
   never see the banner again. */
const CONSENT_INIT = `try{
var d=window.dataLayer=window.dataLayer||[];
function gtag(){d.push(arguments)}
window.gtag=gtag;
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500});
var c=null;try{c=localStorage.getItem("pb-consent")}catch(e){}
if(c==="granted")gtag("consent","update",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"granted",analytics_storage:"granted"});
}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Watch Free Live TV Channels Worldwide`,
    template: `%s`,
  },
  description: `Discover public free-to-air TV channels worldwide on ${SITE_NAME}. Explore live news, sports, movies, music, kids' channels and more.`,
  keywords: [
    "Playbeat Live",
    "free live TV",
    "open streaming",
    "IPTV",
    "free-to-air channels",
    "no login streaming",
  ],
  authors: [{ name: SITE_NAME }],
  icons: {
    icon: [
      { url: "/brand/logo-mark-512.png", type: "image/png", sizes: "512x512" },
      { url: "/icons/pwa-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },
  applicationName: SITE_NAME,
  openGraph: {
    title: `${SITE_NAME} — Watch Free Live TV Channels Worldwide`,
    description: `Discover public free-to-air TV channels worldwide on ${SITE_NAME}. Explore live news, sports, movies, music, kids' channels and more.`,
    siteName: SITE_NAME,
    url: `${SITE_URL}/`,
    images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Watch Free Live TV Channels Worldwide`,
    description: `Discover public free-to-air TV channels worldwide on ${SITE_NAME}. Explore live news, sports, movies, music, kids' channels and more.`,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="violet">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {ADSENSE_CLIENT && (
          <script dangerouslySetInnerHTML={{ __html: CONSENT_INIT }} />
        )}
      </head>
      <body
        className={`${monaSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <JsonLd data={websiteJsonLd()} />
        {children}

        {/* Google AdSense loader — one per site; display units are wired in
            src/components/stream/ad-slot.tsx and activate per slot once a
            unit ID (NEXT_PUBLIC_ADSENSE_SLOT_*) is configured. */}
        {ADSENSE_CLIENT && (
          <Script
            id="adsense-loader"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            strategy="afterInteractive"
            async
            crossOrigin="anonymous"
          />
        )}

        <Toaster />
        {ADSENSE_CLIENT && <ConsentBanner />}
      </body>
    </html>
  );
}
