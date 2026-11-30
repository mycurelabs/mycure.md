import type { Metadata } from "next"
import { InnerLayout } from "@/components/site/blocks"
import { Directory } from "@/components/site/find/Directory"
import "./find.css"

export const metadata: Metadata = {
  title: "Find a doctor or clinic | MYCURE",
  description: "Search doctors and clinics by specialty, name or city, then request an appointment.",
  alternates: { canonical: "/find" },
  // Exploration with demo data: never indexed.
  robots: { index: false, follow: false },
}

export default function FindPage() {
  return (
    <InnerLayout route="/find">
      <Directory />
    </InnerLayout>
  )
}
