import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Crumbs, InnerLayout, SubHero } from "@/components/site/blocks"
import { Booking } from "@/components/site/find/Booking"
import { doctors, initials } from "@/components/site/find/data"
import "../../find.css"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => doctors.map((d) => ({ slug: d.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const d = doctors.find((x) => x.slug === slug)
  return d ? { title: `${d.name}, ${d.spec} | MYCURE`, description: `Request an appointment with ${d.name}.`, robots: { index: false, follow: false } } : {}
}

export default async function DoctorPage({ params }: Props) {
  const { slug } = await params
  const d = doctors.find((x) => x.slug === slug)
  if (!d) notFound()
  return (
    <InnerLayout route={`/find/doctors/${d.slug}`}>
      <div className="mb">
        <p className="mb-demo" role="note"><strong>Demo data:</strong> these doctors, clinics and reviews are examples.</p>
      </div>
      <SubHero light labelledBy="h-page">
        <Crumbs items={[["/", "Home"], ["/find", "Find a doctor or clinic"], [null, d.name]]} />
        <div className="mb doc-head">
          <span className="mb-avatar" aria-hidden="true">{initials(d.name)}</span>
          <div>
            <h1 className="display page-title" id="h-page">{d.name}</h1>
            <p className="definition">{d.cred} · {d.spec}</p>
            <p className="mb-muted">{d.city}</p>
          </div>
        </div>
        <p className="note">{d.tags}</p>
        <Booking doctor={d} />
      </SubHero>
    </InnerLayout>
  )
}
