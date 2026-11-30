import type React from "react"
import "./globals.css"
import { Inter, Lora } from "next/font/google"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollProgress } from "@/components/magicui/scroll-progress"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Analytics as VercelAnalytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics as GoogleAnalytics } from "@/components/analytics"
import { Footer } from "@/components/sections/Footer"
import { StructuredData } from "@/components/structured-data"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://mycure.md"),
  title: {
    default: "MYCURE — EMR and Clinic Management System for Healthcare",
    template: "%s | MYCURE",
  },
  description: "Streamline your clinic with MYCURE. Trusted by leading Philippine healthcare providers. HIPAA-aligned safeguards, works offline. Free trial.",
  keywords: [
    "clinic management system",
    "healthcare management software",
    "EMR Philippines",
    "electronic medical records",
    "clinic software Philippines",
        "HIPAA-aligned healthcare software",
    "patient management system",
    "medical practice management",
    "healthcare automation",
  ],
  authors: [{ name: "MYCURE", url: "https://mycure.md" }],
  creator: "MYCURE by Team OPS Inc.",
  publisher: "Team OPS Inc.",
  generator: null,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://mycure.md",
    siteName: "MYCURE",
    title: "MYCURE — EMR and Clinic Management System for Healthcare",
    description: "Transform your healthcare practice with MYCURE. Trusted by leading Philippine healthcare providers. HIPAA-aligned safeguards, works offline.",
    images: [
      {
        url: "/og-banners/mycure-og-banner.webp",
        width: 1200,
        height: 630,
        alt: "MYCURE - Clinic Management System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MYCURE — EMR and Clinic Management System for Healthcare",
    description: "Transform your healthcare practice with MYCURE. Trusted by leading Philippine healthcare providers.",
    site: "@mycuremd",
    creator: "@mycuremd",
    images: ["/og-banners/mycure-og-banner.webp"],
  },
  alternates: {
    canonical: "https://mycure.md",
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  }
}

// Analytics only on the production deployment; previews never reach live analytics.
const live = process.env.VERCEL_ENV === "production"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <StructuredData />
        {/* No JS: framer SSR emits inline opacity:0 for entrance states; show them. */}
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: `[style*="opacity:0"],.reveal{opacity:1!important;transform:none!important}` }} />
        </noscript>
      </head>
      <body className={`${inter.variable} ${lora.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <ScrollProgress />
              {children}
              <Footer />
          </TooltipProvider>
        </ThemeProvider>
        {live && <GoogleAnalytics />}
        {live && <VercelAnalytics />}
        {live && <SpeedInsights />}
      </body>
    </html>
  )
}
