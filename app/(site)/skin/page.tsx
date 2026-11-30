import {
  Block,
  Crumbs,
  DemoCta,
  Faq,
  FaqItem,
  InnerLayout,
  Point,
  Points,
  Reviewed,
  Scope,
  SubHero,
  TextLink,
  WorthKnowing,
} from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/skin")

export default function Page() {
  return (
    <InnerLayout route="/skin">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Skin and aesthetic clinics"],
          ]}
        />
        <div className="sub-hero-grid">
          <div className="sub-hero-text">
            <p className="kicker">Skin and aesthetic clinics</p>
            <h1 className="display page-title pair" id="h-page">
              <span>From signed consent</span> <span>to the counter.</span>
            </h1>
            <p className="definition">
              MYCURE is clinic management software for skin and aesthetic clinics: consent signed at the kiosk, sales at the counter and
              product stock, in one system.
            </p>
            <div className="prose">
              <p>Before a procedure, a patient completes a consent form. After the visit, a colleague handles a skincare purchase.</p>
            </div>
            <p className="note">
              <TextLink href="/modules/pos">POS</TextLink> and <TextLink href="/modules/inventory">Inventory</TextLink> are add-on modules.
            </p>
            <DemoCta />
          </div>
          <figure className="sub-hero-media">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/skin-clinic-consent-v2.jpg"
                width={1672}
                height={941}
                loading="eager"
                decoding="async"
                alt="AI illustration: A skin-clinic colleague explains consent while a patient uses a stylus on an unbranded tablet."
              />
              <span className="photo-label">AI ILLUSTRATION</span>
            </div>
            <figcaption>A colleague guiding a patient through a consent form.</figcaption>
          </figure>
        </div>
      </SubHero>

      <Block labelledBy="h-consent">
        <h2 className="display d-m" id="h-consent">
          Consent, signed before the procedure.
        </h2>
        <div className="prose">
          <p>
            A walk-in patient checks in at the kiosk before a procedure. They read the consent form and sign it on the signature pad. In
            MYCURE, consent form presets include procedure consent and photography and media consent.
          </p>
        </div>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how Patient Flow works</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-counter">
        <h2 className="display d-m" id="h-counter">
          At the counter and in the stock room.
        </h2>
        <div className="prose">
          <p>
            After a treatment, a patient buys a skincare product on the way out. A colleague sells it at the counter. In MYCURE, your clinic
            also tracks its product stock, including what is expiring this month.
          </p>
        </div>
        <Points>
          <Point term="At the counter">Sell at the counter, and print barcode labels for retail products.</Point>
          <Point term="Transfers">Request stock from another stock room or branch; the other side fulfills it.</Point>
          <Point term="Expiry">Stock shows as available, expiring this month or expired.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Stock is not picked by earliest expiry.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-credits">
        <h2 className="display d-m" id="h-credits">
          Gift certificates and credit balances.
        </h2>
        <div className="prose">
          <p>
            Some patients buy a gift certificate for someone else. Others have a credit balance with your clinic. In MYCURE, the cashier
            handles gift certificates, promos and patient credit balances.
          </p>
        </div>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Dedicated before-and-after photo galleries, injection mapping and treatment-session package tracking are not included.</li>
            <li>There are no memberships or loyalty points.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Record signed consent on a signature pad",
            "Sell at the counter and print barcode labels for retail products (POS)",
            "Transfer stock between branches and track expiry (Inventory)",
            "Handle gift certificates, promos and patient credit balances",
          ]}
          doesNot={[
            "Keep before-and-after photo galleries",
            "Map injections or record laser parameters",
            "Track sessions across a course of treatments",
            "Run memberships or loyalty points",
            "Pick stock by earliest expiry",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can patients sign consent forms electronically?">
            <p>
              Yes. At the kiosk, a walk-in patient reads the consent form and signs it on the signature pad. Consent form presets include
              procedure consent and photography and media consent.
            </p>
          </FaqItem>
          <FaqItem q="Can we sell skincare products at the counter?">
            <p>Yes, in the POS module. Colleagues sell at the counter and print barcode labels for retail products.</p>
          </FaqItem>
          <FaqItem q="Does MYCURE track treatment sessions?">
            <p>No. MYCURE does not track sessions across a course of treatments.</p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-18">18 November 2026</Reviewed>
      </Block>

      <Block>
        <p>
          <DemoCta />
        </p>
        <p>
          <TextLink href="/pricing">Pricing</TextLink>
        </p>
      </Block>
    </InnerLayout>
  )
}
