import { Block, Crumbs, DemoCta, Faq, FaqItem, InnerLayout, Point, Points, Reviewed, SubHero, TextLink } from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/pricing")

export default function Page() {
  return (
    <InnerLayout route="/pricing">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Pricing"],
          ]}
        />
        <p className="kicker">Pricing</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Priced per site</span> <span>and per module.</span>
        </h1>
        <p className="definition">
          MYCURE is priced per site and per module. Pricing follows a conversation about your sites and the modules and workflows your team
          needs.
        </p>
        <div className="prose">
          <p>
            Before anyone compares systems, finance asks what it will cost across your branches. The answer depends on how many sites you
            run and which modules your teams need. Book a demo and walk us through your sites and workflows. We'll follow up with pricing
            for your network.
          </p>
        </div>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-built">
        <h2 className="display d-m" id="h-built">
          How pricing is built.
        </h2>
        <Points>
          <Point term="Core modules">
            The Core modules are Registration, Patient records, Billing and cashier, and Queueing. They are part of each site's price.
          </Point>
          <Point term="Add-on modules">
            Add-on modules, such as Laboratory, Pharmacy and Analytics, are priced per module.{" "}
            <TextLink href="/modules">See the modules</TextLink>
          </Point>
          <Point term="Maestro">
            <TextLink href="/maestro">Maestro</TextLink> is a separately priced add-on, for sites whose team needs to keep registering
            patients and updating records on their local network when their own internet drops. The desktop server, local power and the
            site's network must remain available. Server requirements and responsibilities are confirmed during scoping. Sites without
            Maestro need an internet connection.
          </Point>
        </Points>
      </Block>

      <Block labelledBy="h-ask">
        <h2 className="display d-m" id="h-ask">
          What we'll ask about.
        </h2>
        <Points>
          <Point term="Sites">How many sites you run. Pricing is per site.</Point>
          <Point term="Modules">Which modules your teams need. Pricing is per module.</Point>
          <Point term="Workflows">How your teams work today, so the demo shows the parts that matter to you.</Point>
          <Point term="Maestro">Whether any of your sites need Maestro.</Point>
        </Points>
        <p className="note">Head office sees every branch without Maestro.</p>
      </Block>

      <Block light label="Bringing your lists">
        <div className="prose">
          <p>Patient, service and product lists can be imported by CSV.</p>
        </div>
      </Block>

      <Block labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="How is MYCURE priced?">
            <p>
              Per site and per module. Book a demo to discuss the modules and workflows your team needs, and we'll follow up with pricing
              for your network.
            </p>
          </FaqItem>
          <FaqItem q="What are Core modules and Add-on modules?">
            <p>
              Core modules are Registration, Patient records, Billing and cashier, and Queueing. They are part of each site's price.{" "}
              <TextLink href="/modules">Add-on modules</TextLink>, such as Laboratory, Pharmacy and Analytics, are priced per module.
            </p>
          </FaqItem>
          <FaqItem q="Is Maestro included?">
            <p>
              No. Maestro is a separately priced add-on, for sites whose team needs to keep registering patients and updating records on
              their local network when their own internet drops. Server requirements and responsibilities are confirmed during scoping.
              Sites without Maestro need an internet connection.
            </p>
          </FaqItem>
          <FaqItem q="Do we need Maestro for head office to see every branch?">
            <p>No. Head office sees every branch without Maestro.</p>
          </FaqItem>
          <FaqItem q="Can we bring our existing patient lists?">
            <p>Patient, service and product lists can be imported by CSV.</p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-18">18 November 2026</Reviewed>
      </Block>

      <Block light>
        <p>
          <DemoCta />
        </p>
      </Block>
    </InnerLayout>
  )
}
