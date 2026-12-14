import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { PwaRegister } from "@/components/layout/PwaRegister";
import "./globals.css";

// Self-hosted latin variable fonts (SIL OFL, see src/app/fonts/OFL-*.txt).
// next/font/google fetched these from Google at build time, and the daily
// scheduled build failed on 2026-12-14 when that fetch returned a font URL
// the Next 15.1 loader could not parse. Local files keep builds offline-safe.
const inter = localFont({
  src: "./fonts/Inter-latin-var.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-sans",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const sourceSerif = localFont({
  src: "./fonts/SourceSerif4-latin-var.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-latin-var.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-mono",
  fallback: ["ui-monospace", "Consolas", "monospace"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F7" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1918" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.githubUrl }],
  creator: siteConfig.author.name,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  alternates: {
    types: {
      "application/rss+xml": `${siteConfig.url}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-bg text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:min-h-[44px] focus:inline-flex focus:items-center focus:px-4 focus:rounded-control focus:bg-accent focus:text-accent-ink focus:text-[15px] focus:font-medium"
          >
            Skip to content
          </a>
          <Navbar />
          <main
            id="main-content"
            className="flex-1 max-w-page w-full mx-auto px-4 sm:px-6 py-6 sm:py-10"
          >
            {children}
          </main>
          <Footer />
          <BackToTopButton />
          <PwaRegister />
          {process.env.VERCEL === "1" && (
            <Script
              src="/_vercel/insights/script.js"
              strategy="afterInteractive"
            />
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
