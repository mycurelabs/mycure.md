// Website blocks from lfh-storybook (Website › Overview: layouts, blocks, header and footer; website-layout-kit.vue).
// Landing layout: Hero, Problem, UseCase, Pillar, Modules, Proof, Start, Closing.
// Inner layout: SubHero, Block (plain, light, ruled), then Points, WorthKnowing, Scope, Faq, the demo CTA.
// Markup and class names follow the website draft, so app/(site)/site.css styles them unchanged.
import type { ReactNode } from "react"
import { DEMO } from "./nav"
import { pageMeta } from "./page-meta"

const ORIGIN = "https://mycure.md"

function JsonLd({ route }: { route: string }) {
  const ld = pageMeta[route]?.jsonld
  if (!ld?.length) return null
  const json = JSON.stringify(ld).replaceAll("https://www.mycure.md", ORIGIN).replaceAll("<", "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

type Layout = { route: string; children: ReactNode }
export const LandingLayout = ({ route, children }: Layout) => (
  <>
    <JsonLd route={route} />
    <main id="top" tabIndex={-1} className="layout-landing">{children}</main>
  </>
)
export const InnerLayout = ({ route, children }: Layout) => (
  <>
    <JsonLd route={route} />
    <main id="top" tabIndex={-1} className="layout-inner">{children}</main>
  </>
)

type SectionProps = {
  id?: string
  label?: string
  labelledBy?: string
  light?: boolean
  rule?: boolean
  variant?: string
  /** Children sit in the section directly, not in .wrap. */
  bare?: boolean
  /** Full-bleed content after the .wrap (photos, figures). */
  after?: ReactNode
  children?: ReactNode
}

const section = (kind: string) =>
  function Section({ id, label, labelledBy, light, rule, variant, bare, after, children }: SectionProps) {
    const cls = [kind, variant, light && "light", rule && "rule-top"].filter(Boolean).join(" ")
    return (
      <section id={id} className={cls} aria-label={label} aria-labelledby={labelledBy}>
        {bare ? children : <div className="wrap">{children}</div>}
        {after}
      </section>
    )
  }

// Landing blocks
export const Hero = section("hero")
export const Problem = section("problem screen")
export const UseCase = section("usecase teaser")
export const Pillar = section("pillar screen")
export const Modules = section("modules screen")
export const Proof = section("proof")
export const Start = section("start screen")
export const Closing = section("closing")
// Inner blocks
export const SubHero = section("sub-hero")
export const Block = section("block")

export const DemoCta = ({ children = "Book a demo" }: { children?: ReactNode }) => <a className="cta" href={DEMO}>{children}</a>
export const TextLink = ({ href, children }: { href: string; children: ReactNode }) => <a className="textlink" href={href}>{children}</a>

export function Crumbs({ items }: { items: [string | null, string][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([href, label]) => (
          <li key={label}>{href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export const Points = ({ children }: { children: ReactNode }) => <dl className="points">{children}</dl>
export const Point = ({ term, children }: { term: ReactNode; children: ReactNode }) => (
  <div><dt>{term}</dt><dd>{children}</dd></div>
)

/** The kit's "Worth knowing" aside: one fact the reader may miss. */
export const WorthKnowing = ({ title, variant, children }: { title?: string; variant?: string; children: ReactNode }) => (
  <div className={variant ? `limits ${variant}` : "limits"}>
    {title && <h3>{title}</h3>}
    {children}
  </div>
)

export const Scope = ({ does, doesNot }: { does: ReactNode[]; doesNot: ReactNode[] }) => (
  <div className="scope">
    <div className="scope-does"><h3>MYCURE does</h3><ul>{does.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
    <div className="scope-not"><h3>MYCURE does not</h3><ul>{doesNot.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
  </div>
)

export const Faq = ({ children }: { children: ReactNode }) => <div className="faq">{children}</div>
export const FaqItem = ({ q, children }: { q: string; children: ReactNode }) => (
  <div className="faq-item"><h3>{q}</h3>{children}</div>
)

export const Placeholder = ({ ratio, children }: { ratio?: string; children: ReactNode }) => (
  <div className={ratio ? `ph r-${ratio}` : "ph"}><p className="ph-cap">{children}</p></div>
)

export const Reviewed = ({ date, children }: { date: string; children: ReactNode }) => (
  <p className="reviewed">Last reviewed: <time dateTime={date}>{children}</time></p>
)

/** Page behaviour from the draft (the Maestro diagram), run once after the markup. */
export const BehaviourScript = ({ code }: { code: string }) => <script dangerouslySetInnerHTML={{ __html: code }} />
