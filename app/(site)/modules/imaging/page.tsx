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

export const metadata = pageMetadata("/modules/imaging")

export default function Page() {
  return (
    <InnerLayout route="/modules/imaging">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Imaging"],
          ]}
        />
        <p className="kicker">Imaging</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Each imaging report,</span> <span>from its template.</span>
        </h1>
        <p className="definition">
          Imaging is the module in MYCURE's clinic management software that works as your radiology information system (RIS) on the order
          and report side: imaging tests and packages, the imaging queue, worklists, report templates and printed results.
        </p>
        <div className="prose">
          <p>
            A patient comes in for a chest X-ray and waits for the imaging station to call them. When the X-ray is done, someone has to
            write the report, sign it and print it.
          </p>
        </div>
        <p className="limit-line">
          Imaging is for clinics and diagnostic centers that run their own X-ray, ultrasound or other imaging station.
        </p>
        <p className="limit-line">
          MYCURE does not link to an image archive, send worklists to imaging machines, or show images in a viewer.
        </p>
        <p className="note">Imaging, Physical exams and Laboratory are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-tests">
        <h2 className="display d-m" id="h-tests">
          Your imaging tests and packages.
        </h2>
        <div className="prose">
          <p>Before the imaging station opens, someone sets up the tests the clinic offers and the packages it sells.</p>
        </div>
        <Points>
          <Point term="Tests by section">Add imaging tests by section. A test can carry a price for billing.</Point>
          <Point term="Restricted tests">Limit sensitive results to named staff.</Point>
          <Point term="Packages">Set up imaging test packages.</Point>
          <Point term="Import">Bring in your imaging tests and templates by CSV.</Point>
        </Points>
      </Block>

      <Block light labelledBy="h-send">
        <h2 className="display d-m" id="h-send">
          From the front desk to the imaging list.
        </h2>
        <div className="prose">
          <p>The doctor has asked for an X-ray, and the patient goes back to the front desk.</p>
        </div>
        <Points>
          <Point term="Send to imaging">
            The front desk sends the patient, with the doctor's imaging order, to the imaging queue. Billing lines are created at the same
            time.
          </Point>
          <Point term="Imaging queue">Imaging has its own queue, which can show on a TV in the waiting area.</Point>
          <Point term="Worklists">
            A test worklist shows one row per test. Filter it by section and by status: pending, completed, verified, finalized or sent out,
            and export it. An order worklist shows one row per order.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>
            A doctor's imaging order does not go straight to the imaging list. Orders from the visit are picked up when the patient is sent
            to imaging.
          </p>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how Patient Flow works</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-report">
        <h2 className="display d-m" id="h-report">
          Write the report on its template.
        </h2>
        <div className="prose">
          <p>The ultrasound is done, and the sonologist's reading has to go into the patient's report.</p>
        </div>
        <Points>
          <Point term="Presets">
            Report templates come ready for 11 exams: chest and pelvic X-ray, abdominal, pelvic and whole-abdomen ultrasound, CT head, CT
            abdomen-pelvis, MRI brain, MRI lumbar spine, 12-lead ECG and 2D echo. Each reads Findings, Impression and Recommendations.
          </Point>
          <Point term="Template editor">Adjust report templates in the imaging template editor.</Point>
          <Point term="Report details">Enter the Control ID, the estimated release date and the requesting physician for each test.</Point>
          <Point term="Signatories">
            The technologist signs, with the radiologist, sonologist or cardiologist. Hide a reader field for tests that do not need it.
          </Point>
          <Point term="Attachments">Attach images or PDFs to the report.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the imaging report template editor will go here.
          </Placeholder>
          <figcaption>Adjust report templates in the imaging template editor.</figcaption>
        </figure>
        <WorthKnowing title="Worth knowing">
          <p>Report templates are editable text, not structured fields.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-signoff">
        <h2 className="display d-m" id="h-signoff">
          Signed off in three steps.
        </h2>
        <div className="prose">
          <p>Before the report leaves the imaging station, it is completed, verified and finalized.</p>
        </div>
        <Points>
          <Point term="Three steps">
            Complete, verify and finalize each test. Each step is confirmed, and the test keeps who did it and when.
          </Point>
          <Point term="Amendments">A finalized test keeps its amendment history.</Point>
          <Point term="Print">
            Print the imaging order or each result, with or without a watermark, plus a claim stub and a Control ID label.
          </Point>
          <Point term="With the APE">Print finalized imaging results with the APE report. This needs Physical exams.</Point>
          <Point term="Reader's fees">
            The Readers Census lists finalized imaging tests with their radiologist, sonologist or cardiologist, the reader's fee and the
            price. Filter by section and period, and export.
          </Point>
          <Point term="Sent out">Mark a test as sent out.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Imaging has no send-out list or send-out report.</p>
        </WorthKnowing>
      </Block>

      <Block label="Laboratory">
        <p className="note">
          Lab tests are covered on their own page: <TextLink href="/modules/laboratory">Laboratory</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>MYCURE does not link to an image archive, send worklists to imaging machines, or show images in a viewer.</li>
            <li>
              A doctor's imaging order does not go straight to the imaging list. Orders from the visit are picked up when the patient is
              sent to imaging.
            </li>
            <li>There is no routing slip.</li>
            <li>Imaging has no send-out list or send-out report.</li>
            <li>Report templates are editable text, not structured fields.</li>
            <li>Imaging is part of MYCURE's clinic management software, not a separate RIS product.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Set up imaging test packages (Imaging)",
            "Import imaging tests and templates by CSV (Imaging)",
            "Run an imaging queue with its own waiting-room display (Imaging)",
            "Hold report templates, from 11 presets or your own edits (Imaging)",
            "Keep who completed, verified and finalized each test, and when (Imaging)",
            "Print each imaging result, with or without a watermark (Imaging)",
            "List reader's fees for finalized imaging tests (Imaging)",
          ]}
          doesNot={[
            "Link to an image archive, send worklists to imaging machines, or show images in a viewer",
            "Print a routing slip",
            "Send a doctor's imaging order straight to the imaging list",
            "Keep a send-out list or send-out report for imaging",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does MYCURE send worklists to our X-ray or ultrasound machines, or link to an image archive?">
            <p>
              No. MYCURE does not link to an image archive, send worklists to imaging machines, or show images in a viewer. With Imaging,
              staff attach images or PDFs to the report.
            </p>
          </FaqItem>
          <FaqItem q="Can we use our own report templates?">
            <p>
              Yes, in the Imaging module. Import your imaging tests and templates by CSV, then adjust report templates in the imaging
              template editor. Templates also come ready for 11 common exams.
            </p>
          </FaqItem>
          <FaqItem q="Does a doctor's imaging order go straight to the imaging list?">
            <p>
              No. Orders from the visit are picked up when the patient is sent to imaging. With Imaging, the front desk sends the patient,
              with the doctor's imaging order, to the imaging queue.
            </p>
          </FaqItem>
          <FaqItem q="Can we see reader's fees for radiologists and sonologists?">
            <p>
              Yes, in the Imaging module. The Readers Census lists finalized imaging tests with their reader, the reader's fee and the
              price, and you can export it.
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
