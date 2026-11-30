import type { Metadata, Viewport } from "next"
import { Manrope, Hanken_Grotesk } from "next/font/google"
import { Analytics as VercelAnalytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics as GoogleAnalytics } from "@/components/analytics"
import { SiteHeader, SiteFooter } from "@/components/site/SiteHeader"
import { siteBehaviour } from "@/components/site/scripts"
import { RevealOnScroll } from "@/components/site/RevealOnScroll"
import "./site.css"

const display = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display" })
const text = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-text" })

export const metadata: Metadata = {
  metadataBase: new URL("https://mycure.md"),
  icons: { icon: [{ url: "/favicon.ico" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light", themeColor: "#FBF9F5" }

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MYCURE",
  legalName: "Team OPS Inc.",
  url: "https://mycure.md",
  logo: "https://mycure.md/mycure-logo.svg",
  sameAs: ["https://www.facebook.com/mycure.md/", "https://www.instagram.com/mycure.md/", "https://www.linkedin.com/company/mycure"],
}

// Analytics only on the production deployment; previews never reach live analytics.
const live = process.env.VERCEL_ENV === "production"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body>
        <a className="skip-link" href="#top">Skip to main content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <script dangerouslySetInnerHTML={{ __html: siteBehaviour }} />
        <RevealOnScroll />
        {live && <GoogleAnalytics />}
        {live && <VercelAnalytics />}
        {live && <SpeedInsights />}
      </body>
    </html>
  )
}
