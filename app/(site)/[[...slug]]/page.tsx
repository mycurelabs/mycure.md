import type { Metadata } from "next"
import { notFound } from "next/navigation"
import pages from "@/content/site/pages.json"
import { ogKey } from "@/components/site/og"

// Pages come from the website draft via scripts/import-site-draft.py.
type Page = { title: string; description: string; jsonld: unknown[]; main: string; scripts: string[] }
const all = pages as Record<string, Page>
const ORIGIN = "https://mycure.md"

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(all).map((r) => ({ slug: r === "/" ? [] : r.slice(1).split("/") }))
}

type Props = { params: Promise<{ slug?: string[] }> }
const route = (slug?: string[]) => "/" + (slug ?? []).join("/")

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = route((await params).slug)
  const p = all[r]
  if (!p) return {}
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: r },
    openGraph: { images: [{ url: `/og/${ogKey(r)}`, width: 1200, height: 630, alt: p.title }], type: "website", siteName: "MYCURE", locale: "en_PH", url: r, title: p.title, description: p.description },
    twitter: { card: "summary_large_image", images: [`/og/${ogKey(r)}`], site: "@mycuremd", title: p.title, description: p.description },
    // Exploration branch: keep out of search until the owner's launch go (as the draft does).
    robots: { index: false, follow: false },
  }
}

export default async function SitePage({ params }: Props) {
  const p = all[route((await params).slug)]
  if (!p) notFound()
  const ld = JSON.stringify(p.jsonld).replaceAll("https://www.mycure.md", ORIGIN).replaceAll("<", "\\u003c")
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <main id="top" tabIndex={-1} dangerouslySetInnerHTML={{ __html: p.main }} />
      {p.scripts.map((s, i) => <script key={i} dangerouslySetInnerHTML={{ __html: s }} />)}
    </>
  )
}
