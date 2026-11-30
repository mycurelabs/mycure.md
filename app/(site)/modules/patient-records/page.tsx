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

export const metadata = pageMetadata("/modules/patient-records")

export default function Page() {
  return (
    <InnerLayout route="/modules/patient-records">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Patient records"],
          ]}
        />
        <p className="kicker">Patient records</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Write the consult,</span> <span>code the diagnosis.</span>
        </h1>
        <p className="definition">
          Patient records is the module in MYCURE's clinic management software that works as your electronic medical record (EMR): consult
          views, ICD-10 coding, form and certificate presets, signed consent and patient import.
        </p>
        <div className="prose">
          <p>
            A patient sits down for a consult. The doctor writes the notes and codes the diagnosis, and before the patient leaves, the
            clinic issues a fit-to-work certificate.
          </p>
        </div>
        <p className="limit-line">Patient records is for clinics whose doctors and nurses write consults and issue certificates.</p>
        <p className="note">Patient records is a Core module, part of each site's price.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-consult">
        <h2 className="display d-m" id="h-consult">
          The views doctors write consults in.
        </h2>
        <div className="prose">
          <p>The general practitioner writes in SOAP, and the pediatrician down the hall writes in the Pedia view.</p>
        </div>
        <Points>
          <Point term="Views">Write each consult in a SOAP, Classic, Pedia, Dental or PME view.</Point>
          <Point term="Diagnosis codes">Code each diagnosis with an ICD-10 lookup.</Point>
          <Point term="Patient list">The patient list shows the branch of each patient's last visit.</Point>
        </Points>
        <p className="note">Dental and Physical exams (APE/PEME) are add-on modules.</p>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of a SOAP consult with the ICD-10 lookup open will go here.
          </Placeholder>
          <figcaption>Code each diagnosis with an ICD-10 lookup.</figcaption>
        </figure>
      </Block>

      <Block light labelledBy="h-forms">
        <h2 className="display d-m" id="h-forms">
          Certificates and consent, from presets.
        </h2>
        <div className="prose">
          <p>A new hire needs a pre-employment fitness certificate, and the next patient must sign consent before a procedure.</p>
        </div>
        <Points>
          <Point term="Presets">Start forms and templates from presets, then edit them for your clinic.</Point>
          <Point term="Certificates">
            Certificate presets include pre-employment fitness, return to work, APE summary, travel, diving and sports clearance.
          </Point>
          <Point term="Consent forms">
            Consent presets include RA 10173 data privacy consent, HMO assignment of benefits, procedure consent, and photography and media
            consent.
          </Point>
          <Point term="Signature pad">At the kiosk, the patient signs the consent form on a signature pad.</Point>
        </Points>
      </Block>

      <Block labelledBy="h-records">
        <h2 className="display d-m" id="h-records">
          Bring records in, print them out.
        </h2>
        <div className="prose">
          <p>Before the patient leaves, they ask for a copy of today's prescription and certificate.</p>
        </div>
        <Points>
          <Point term="Import">Import your patients by CSV.</Point>
          <Point term="Print">Print prescriptions, certificates, results and other records.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Patient imports do not detect duplicates, so check the list before importing.</li>
            <li>
              Not every part of a consult prints. Vitals, chief complaint, history of present illness, review of systems, physical exam,
              diagnosis, procedures, discharge notes and attachments have no print option.
            </li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light label="Pediatrics and Dental">
        <p className="note">
          Children's consults and dental charts are covered on their own pages: <TextLink href="/modules/pediatrics">Pediatrics</TextLink> ·{" "}
          <TextLink href="/modules/dental">Dental</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>The patient record is shared across branches. Encounter charts are not.</li>
            <li>Doctors look up each ICD-10 code.</li>
            <li>MYCURE does not keep before-and-after photo galleries.</li>
            <li>Patient imports do not detect duplicates, so check the list before importing.</li>
            <li>
              Not every part of a consult prints. Vitals, chief complaint, history of present illness, review of systems, physical exam,
              diagnosis, procedures, discharge notes and attachments have no print option.
            </li>
            <li>Patient records is part of MYCURE's clinic management software, not a separate EMR product.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block rule label="What MYCURE does and does not do">
        <Scope
          does={[
            "Give doctors SOAP, Classic and Pedia consult views",
            "Code each diagnosis with an ICD-10 lookup",
            "Hold form, certificate and consent presets you can edit",
            "Record consent signed on a signature pad",
            "Import patients by CSV",
            "Print prescriptions, certificates, results and other records",
          ]}
          doesNot={[
            "Share encounter charts across branches",
            "Keep before-and-after photo galleries",
            "Detect duplicates when patients are imported",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Which views can doctors write consults in?">
            <p>SOAP, Classic, Pedia, Dental and PME views.</p>
          </FaqItem>
          <FaqItem q="Do encounter charts follow a patient to another branch?">
            <p>No. The patient record is shared across branches. Encounter charts are not.</p>
          </FaqItem>
          <FaqItem q="Can we bring in our existing patient list?">
            <p>Yes. Import your patients by CSV. Patient imports do not detect duplicates, so check the list before importing.</p>
          </FaqItem>
          <FaqItem q="Can we edit the certificate and consent templates?">
            <p>Yes. Start forms and templates from presets, then edit them for your clinic.</p>
          </FaqItem>
          <FaqItem q="Do patient records need internet?">
            <p>
              Sites without Maestro need an internet connection. With <TextLink href="/maestro">Maestro</TextLink>, the team can keep
              registering patients and updating records on the site's local network if its internet drops. Maestro is optional and priced
              separately. This answer describes registration and patient records. Ask in the demo about billing and other modules on
              Maestro.
            </p>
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
