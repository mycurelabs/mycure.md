import {
  Block,
  Crumbs,
  DemoCta,
  Faq,
  FaqItem,
  InnerLayout,
  Placeholder,
  Point,
  Points,
  Reviewed,
  Scope,
  SubHero,
  TextLink,
  WorthKnowing,
} from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/modules/laboratory")

export default function Page() {
  return (
    <InnerLayout route="/modules/laboratory">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Laboratory"],
          ]}
        />
        <p className="kicker">Laboratory</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Label the sample,</span> <span>verify the result.</span>
        </h1>
        <p className="definition">
          Laboratory is the module in MYCURE's clinic management software that works as your laboratory information system (LIS): specimen
          labels, result templates, verification and finalization, printed results, sendouts and reader's fees.
        </p>
        <div className="prose">
          <p>
            The morning's samples reach the lab bench. Each tube needs a label, each result needs entering, and someone has to check the
            work before it leaves the lab.
          </p>
        </div>
        <p className="limit-line">Laboratory is for clinics and diagnostic centers that run their own laboratory.</p>
        <p className="note">Laboratory is an add-on module.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-label">
        <h2 className="display d-m" id="h-label">
          Label the specimen.
        </h2>
        <div className="prose">
          <p>A patient arrives with a request for a CBC and a urinalysis and joins the lab queue.</p>
        </div>
        <Points>
          <Point term="Specimen IDs">Set the format and counters for specimen IDs.</Point>
          <Point term="Labels">Print a barcode label or a detailed label for each specimen.</Point>
          <Point term="Packages">Set up lab test packages.</Point>
          <Point term="Lab queue">The lab has its own queue, which can show on a TV in the waiting area.</Point>
          <Point term="Order printing">Select several lab orders and print them in one job, one order to a sheet.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the specimen ID settings will go here.
          </Placeholder>
          <figcaption>Set the format and counters for specimen IDs.</figcaption>
        </figure>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how Patient Flow works</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-results">
        <h2 className="display d-m" id="h-results">
          Enter the result on its template.
        </h2>
        <div className="prose">
          <p>The lipid panel is done, and the medical technologist types the values into the patient's result.</p>
        </div>
        <Points>
          <Point term="Presets">
            The preset result templates cover CBC, urinalysis, fecalysis, chemistry, lipid, HbA1c, thyroid and electrolytes.
          </Point>
          <Point term="Template editor">Adjust result templates in the lab's template editor.</Point>
          <Point term="Import">Bring in your tests and templates by CSV.</Point>
          <Point term="Ranges">
            Each measure stores a reference range and a panic range. Result entry flags critical values instead of blocking them.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>A flagged value is not an alert. MYCURE sends no critical-value alert or notification.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-verify">
        <h2 className="display d-m" id="h-verify">
          Verified and finalized, with a record of who.
        </h2>
        <div className="prose">
          <p>Before a result leaves the lab, one colleague verifies it and the result is finalized.</p>
        </div>
        <Points>
          <Point term="Verified">The test keeps who verified it, and when.</Point>
          <Point term="Finalized">The test keeps who finalized it, and when.</Point>
          <Point term="Printout">Print settings add arrows beside out-of-range values, remarks and your own footer.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Results are not sent to patients by email or text message when they are released.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-sendouts">
        <h2 className="display d-m" id="h-sendouts">
          Tests sent out, and reader's fees.
        </h2>
        <div className="prose">
          <p>A thyroid test goes to a reference lab, and a pathologist reads the day's results.</p>
        </div>
        <Points>
          <Point term="Sendouts">Track each test you send to a reference lab.</Point>
          <Point term="Sendout report">Print a sendout report.</Point>
          <Point term="Reader's fees">See a summary of reader's fees for lab interpretations.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>There is no portal for referring doctors or partner labs.</p>
        </WorthKnowing>
      </Block>

      <Block label="Diagnostic centers">
        <p className="note">
          Running a diagnostic center is covered on its own page: <TextLink href="/diagnostics">Diagnostic centers</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>MYCURE sends no critical-value alert or notification. Critical values are flagged on entry.</li>
            <li>Results are not sent to patients by email or text message when they are released.</li>
            <li>MYCURE does not chart quality control, such as Levey-Jennings or Westgard.</li>
            <li>MYCURE does not show a patient's results side by side over time (cumulative results).</li>
            <li>There is no portal for referring doctors or partner labs.</li>
            <li>Laboratory is part of MYCURE's clinic management software, not a separate LIS product.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Print barcode or detailed specimen labels (Laboratory)",
            "Hold result templates, from presets or a CSV import (Laboratory)",
            "Store reference and panic ranges for each measure (Laboratory)",
            "Store the name and time of each test's verification and finalization (Laboratory)",
            "Track sendouts and print a sendout report (Laboratory)",
            "Summarize reader's fees for lab interpretations (Laboratory)",
          ]}
          doesNot={[
            "Send critical-value alerts or notifications",
            "Email or text results when they are released",
            "Chart quality control",
            "Show cumulative results over time",
            "Offer a portal for referring doctors or partner labs",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can we use our own result templates?">
            <p>
              Yes, in the Laboratory module. Start from the presets or import your tests and templates by CSV, then adjust templates in the
              lab's template editor.
            </p>
          </FaqItem>
          <FaqItem q="Will staff get an alert for a panic value?">
            <p>
              No. In the Laboratory module, result entry flags critical values instead of blocking them, but MYCURE sends no alert or
              notification.
            </p>
          </FaqItem>
          <FaqItem q="Can we see reader's fees for pathologist interpretations?">
            <p>Yes, in the Laboratory module. MYCURE shows a summary of reader's fees for lab interpretations.</p>
          </FaqItem>
          <FaqItem q="Does MYCURE chart quality control, such as Levey-Jennings?">
            <p>No. MYCURE does not chart quality control.</p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-21">21 November 2026</Reviewed>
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
