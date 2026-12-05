import localFont from "next/font/local";
import "./globals.css";
import "katex/dist/katex.min.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SITE_URL, SITE_NAME } from "@/lib/site-config";
import { Metadata } from "next";
import { CookieConsent } from "@/components/blog/CookieConsent";
import { ConsentAwareAnalytics } from "@/components/blog/ConsentAwareAnalytics";
import { SiteViewTracker } from "@/components/analytics/SiteViewTracker";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "300 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-mono",
  weight: "400 700",
  display: "swap",
});

const sourceSerif = localFont({
  src: "./fonts/SourceSerif4-Variable.woff2",
  variable: "--prose-font-family-body",
  weight: "400 700",
  display: "swap",
});

const notoSansDevanagari = localFont({
  src: "./fonts/NotoSansDevanagari-Variable.woff2",
  variable: "--font-devanagari",
  weight: "300 700",
  display: "swap",
});

// 56 chars — within the recommended 50-60 range and packed with the main search keywords.
const HOME_TITLE = `${SITE_NAME} | Full Stack Developer Portfolio & Blog`;
const HOME_DESCRIPTION =
  "Portfolio and technical blog of Subesh Yadav — a full-stack developer building web apps with Next.js, React, Node.js, and Prisma, plus essays, poems, and notes on programming and beyond.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "Subesh Yadav",
    "Full Stack Developer",
    "Web Development",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "Frontend Developer",
    "Backend Developer",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/blog/rss.xml`,
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable} ${notoSansDevanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="google-adsense-account" content="ca-pub-1645582511604527" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'globalThis.__name=globalThis.__name||function(t,v){return Object.defineProperty(t,"name",{value:v,configurable:true})};',
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1645582511604527"
          crossOrigin="anonymous"
        />

        {/* Per-search-engine hint: companion, alternative, social links */}
        <meta name="twitter:creator" content="@subeshyadav" />
      </head>
      <body className="antialiased" style={{ fontFamily: "var(--font-inter)" }}>
        <ThemeProvider>{children}</ThemeProvider>
        <CookieConsent />
        <ConsentAwareAnalytics />
        <SiteViewTracker />
      </body>
    </html>
  );
}
