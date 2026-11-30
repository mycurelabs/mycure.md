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

export const metadata = pageMetadata("/modules/dental")

export default function Page() {
  return (
    <InnerLayout route="/modules/dental">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Dental"],
          ]}
        />
        <p className="kicker">Dental</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Tooth by tooth,</span> <span>surface by surface.</span>
        </h1>
        <p className="definition">Dental adds a dental chart to each patient visit in MYCURE's clinic management software.</p>
        <div className="prose">
          <p>A patient sits down with a sore molar. The dentist opens the visit, checks the tooth and notes what needs work.</p>
        </div>
        <p className="note">
          Dental is for clinics with dentists on the team, whether a dental clinic or a medical clinic that offers dental care.
        </p>
        <p className="note">Dental and Booking are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-chart">
        <h2 className="display d-m" id="h-chart">
          Mark each tooth and surface.
        </h2>
        <div className="prose">
          <p>
            The dentist finds caries on one surface of a molar and an old crown next to it. In MYCURE, the dentist clicks the tooth on the
            chart and marks a status on the whole tooth or on one of its surfaces.
          </p>
        </div>
        <Points>
          <Point term="Dental charting">Chart each visit in the dental view of the patient's record.</Point>
          <Point term="Adult and child teeth">
            Adult teeth are numbered 1 to 32 and child teeth A to T. The chart shows child teeth for patients under 12, and the dentist can
            switch between Child and Adult.
          </Point>
          <Point term="Status per tooth or surface">
            Mark a status on a whole tooth or on one of its surfaces, from 22 status types such as caries, root canal, implant, crown,
            missing, extracted and impacted.
          </Point>
          <Point term="Surfaces">Each tooth has eight crown surfaces and four at the gumline.</Point>
          <Point term="Colors">Each status shows in its own color on the chart.</Point>
          <Point term="Your own statuses">
            Add the clinic's own statuses in settings, each with a type, category, abbreviation and description.
          </Point>
          <Point term="Shared record">The patient's record is shared across your branches. Each chart stays with its visit.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the dental chart in a patient visit, with statuses marked on several teeth, will go here.
          </Placeholder>
          <figcaption>Each status shows in its own color on the chart.</figcaption>
        </figure>
      </Block>

      <Block light labelledBy="h-stages">
        <h2 className="display d-m" id="h-stages">
          What was found, proposed and done.
        </h2>
        <div className="prose">
          <p>
            At the first visit the dentist records what is already in the mouth, proposes a filling and does it two weeks later. In MYCURE,
            each dental note sits in one of three stages: Baseline, Work Proposed or Work Done.
          </p>
        </div>
        <Points>
          <Point term="Three stages">Each dental note is Baseline, Work Proposed or Work Done.</Point>
          <Point term="Copy forward">Copy a finding to Work Proposed, Work Done or both, without retyping it.</Point>
          <Point term="Diagnosis">Add an ICD-10 diagnosis to a dental note.</Point>
          <Point term="Notes">Add free-text notes to each dental note. A note not yet saved is kept as a draft.</Point>
        </Points>
      </Block>

      <Block labelledBy="h-history">
        <h2 className="display d-m" id="h-history">
          Earlier visits, history and the certificate.
        </h2>
        <div className="prose">
          <p>
            A returning patient asks whether the crown was done at the last visit. In MYCURE, the dentist loads the dental notes from chosen
            earlier visits onto today's chart and notes list.
          </p>
        </div>
        <Points>
          <Point term="Earlier visits">Load the dental notes from chosen earlier visits onto the chart and the notes list.</Point>
          <Point term="Dental history">
            Record a dental history: sensitivity, hygiene, discoloration, calculus, the tongue and more. Dental history is part of Patient
            records and does not need the Dental module.
          </Point>
          <Point term="Completion certificate">
            Print a Dental Procedure Completion certificate listing the work done: date, teeth, surfaces and diagnosis.
          </Point>
        </Points>
      </Block>

      <Block light label="Dental clinics">
        <p className="note">
          Booking, check-in and the shared record in a dental clinic are covered on their own page:{" "}
          <TextLink href="/dental">Dental clinics</TextLink>.
        </p>
      </Block>

      <Block labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>The chart and dental notes do not print or export. What prints is the Dental Procedure Completion certificate.</li>
            <li>Teeth use Universal numbering (1 to 32, and A to T for children). FDI numbering is not available.</li>
            <li>There is no periodontal charting: no pocket depths, bleeding, recession or mobility.</li>
            <li>The chart does not record ICDAS or CAST scores.</li>
            <li>
              There is no dental X-ray integration, no lab or prosthetic case orders and no dental procedure codes. Diagnoses use ICD-10.
            </li>
            <li>Each dental chart belongs to a visit. The patient record is shared across branches. Encounter charts are not.</li>
            <li>Dental is part of MYCURE's clinic management software, not a separate dental app.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light label="What MYCURE does and does not do">
        <Scope
          does={[
            "Chart each dental visit in the patient's record (Dental)",
            "Mark a status on each tooth or surface, for adult and child teeth (Dental)",
            "Keep each dental note as Baseline, Work Proposed or Work Done (Dental)",
            "Load dental notes from earlier visits onto the chart (Dental)",
            "Let the clinic add its own dental statuses in settings (Dental)",
            "Print a Dental Procedure Completion certificate listing the work done",
          ]}
          doesNot={[
            "Print or export the dental chart or notes",
            "Offer FDI numbering",
            "Do periodontal charting",
            "Record ICDAS or CAST scores on the chart",
            "Connect to dental X-rays, order lab cases or use dental procedure codes",
            "Share encounter charts across branches",
          ]}
        />
      </Block>

      <Block labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can I print the dental chart?">
            <p>
              No. The chart and dental notes do not print or export. What prints is the Dental Procedure Completion certificate, which lists
              the work done: date, teeth, surfaces and diagnosis.
            </p>
          </FaqItem>
          <FaqItem q="Does it do periodontal charting?">
            <p>
              No. The chart records a status on each tooth and surface. It does not record pocket depths, bleeding, recession or mobility.
            </p>
          </FaqItem>
          <FaqItem q="Does dental charting need an add-on?">
            <p>Yes. Dental is an add-on module. Clinics with it chart each dental visit in the patient's record.</p>
          </FaqItem>
          <FaqItem q="Is Dental a separate app from MYCURE?">
            <p>No. Dental is part of MYCURE's clinic management software, and the chart sits in the patient's record.</p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-21">21 November 2026</Reviewed>
      </Block>

      <Block light>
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
