import { ImageResponse } from "next/og"
import pages from "@/content/site/pages.json"
import { ogKey } from "@/components/site/og"

const size = { width: 1200, height: 630 }

const all = pages as Record<string, { title: string }>
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(all).map((r) => ({ page: ogKey(r) }))
}

// Share image per page: the page title on the MYCURE ground, ink text, accent dot.
export async function GET(_: Request, { params }: { params: Promise<{ page: string }> }) {
  const key = (await params).page
  const r = Object.keys(all).find((k) => ogKey(k) === key)
  const title = ((r && all[r]?.title) ?? "MYCURE").replace(/^MYCURE — /, "").replace(/ \| MYCURE$/, "")
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 88, background: "#FBF9F5", color: "#2A2622" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 600 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#0099CC" }} />MYCURE
        </div>
        <div style={{ fontSize: 68, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>{title}</div>
        <div style={{ height: 1, background: "#DAD3C7" }} />
      </div>
    ),
    size,
  )
}
