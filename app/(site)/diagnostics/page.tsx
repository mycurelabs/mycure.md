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

export const metadata = pageMetadata("/diagnostics")

export default function Page() {
  return (
    <InnerLayout route="/diagnostics">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Diagnostic centers"],
          ]}
        />
        <div className="sub-hero-grid">
          <div className="sub-hero-text">
            <p className="kicker">Diagnostic centers</p>
            <h1 className="display page-title pair" id="h-page">
              <span>Care in the work</span> <span>behind each result.</span>
            </h1>
            <p className="definition">
              MYCURE is clinic management software for diagnostic centers and their laboratories: specimen barcode labels, result templates,
              and a record of who verified and finalized each test.
            </p>
            <div className="prose">
              <p>
                A lab colleague labels a specimen. A result is entered, then verified and finalized. The test records the people behind
                those checks.
              </p>
            </div>
            <p className="note">Laboratory is an add-on module.</p>
            <DemoCta />
          </div>
          <figure className="sub-hero-media">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/laboratory-result-review-wide-v2.jpg"
                width={1672}
                height={941}
                loading="eager"
                decoding="async"
                alt="AI illustration: Laboratory colleagues review a result in a bright laboratory, shown from the doorway with the room and equipment in view."
              />
              <span className="photo-label">AI ILLUSTRATION</span>
            </div>
            <figcaption>A colleague verifying a lab result.</figcaption>
          </figure>
        </div>
      </SubHero>

      <Block labelledBy="h-specimen">
        <h2 className="display d-m" id="h-specimen">
          From specimen to finalized result.
        </h2>
        <div className="prose">
          <p>
            A sample reaches the lab bench. A lab colleague prints its barcode label and enters the result on the test's template. In
            MYCURE, each test records who verified it and who finalized it.
          </p>
        </div>
        <Points>
          <Point term="Specimen labels">Set your specimen ID format and print barcode or detailed labels.</Point>
          <Point term="Result templates">
            Start from presets for CBC, urinalysis, fecalysis, chemistry, lipid, HbA1c, thyroid and electrolytes. Import tests and templates
            by CSV.
          </Point>
          <Point term="Verification">Each test records who verified it and who finalized it, and when.</Point>
          <Point term="Printed results">Printed results can show out-of-range arrows, remarks and a custom footer.</Point>
        </Points>
        <p className="note">Patients wait in the lab queue, which can show on a TV display in the waiting area.</p>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how queues work</TextLink>
        </p>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>
              There are no automatic critical-value alerts, patient text or email notifications on result release, or quality-control
              charting.
            </li>
            <li>Queueing is a Core module. Some stations, such as the lab, run in their own module.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-sendouts">
        <h2 className="display d-m" id="h-sendouts">
          When a test goes out.
        </h2>
        <div className="prose">
          <p>
            Not every test runs in your own lab. Some go to a reference lab. In MYCURE, the lab tracks each test sent out and prints a
            sendout report. Clinic staff can tick a batch of lab orders and print them in one job.
          </p>
        </div>
        <Points>
          <Point term="Packages">Set up test packages.</Point>
          <Point term="Lab order printing">Tick lab orders and print them together, one order per sheet.</Point>
          <Point term="Company and HMO pricing">
            A service can carry coverage agreed with each company or HMO, as an amount or a percentage.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Only lab orders print in a batch.</li>
            <li>Coverage is set by staff. There is no HMO system integration.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="Corporate exams">
        <p className="note">
          Run lab work for company exam days? <TextLink href="/corporate">See Corporate exams</TextLink>
        </p>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Print specimen barcode labels (Laboratory)",
            "Enter results on templates (Laboratory)",
            "Record who verified and finalized each test (Laboratory)",
            "Track tests sent to reference labs (Laboratory)",
            "Print a batch of lab orders in one job (Laboratory)",
            "Keep a lab queue with a TV display (Laboratory)",
          ]}
          doesNot={[
            "Send automatic critical-value alerts",
            "Text or email patients when results are released",
            "Chart quality control",
            "Connect to HMO systems",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does MYCURE record who checked each result?">
            <p>Yes, in the Laboratory module. Each test records who verified it and who finalized it.</p>
          </FaqItem>
          <FaqItem q="Can we track tests we send to a reference lab?">
            <p>Yes, in the Laboratory module. The lab tracks each test sent out and prints a sendout report.</p>
          </FaqItem>
          <FaqItem q="Does MYCURE email or text lab results to patients?">
            <p>No. MYCURE does not email or text lab results.</p>
          </FaqItem>
          <FaqItem q="Does MYCURE alert staff to critical values?">
            <p>No. There are no automatic critical-value alerts.</p>
          </FaqItem>
          <FaqItem q="Does the center need internet?">
            <p>
              Sites without Maestro need an internet connection. With <TextLink href="/maestro">Maestro</TextLink>, the team can keep
              registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced
              separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on
              Maestro.
            </p>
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
