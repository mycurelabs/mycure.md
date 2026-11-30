import type { Metadata } from "next"
import { ogKey } from "./og"
import { pageMeta } from "./page-meta"

export function pageMetadata(r: string): Metadata {
  const { title, description } = pageMeta[r]
  return {
    title,
    description,
    alternates: { canonical: r },
    openGraph: { images: [{ url: `/og/${ogKey(r)}`, width: 1200, height: 630, alt: title }], type: "website", siteName: "MYCURE", locale: "en_PH", url: r, title, description },
    twitter: { card: "summary_large_image", images: [`/og/${ogKey(r)}`], site: "@mycuremd", title, description },
    // Exploration branch: keep out of search until the owner's launch go (as the draft does).
    robots: { index: false, follow: false },
  }
}
