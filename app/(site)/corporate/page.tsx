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

export const metadata = pageMetadata("/corporate")

export default function Page() {
  return (
    <InnerLayout route="/corporate">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Corporate exams"],
          ]}
        />
        <div className="sub-hero-grid">
          <div className="sub-hero-text">
            <p className="kicker">Corporate exams</p>
            <h1 className="display page-title pair" id="h-page">
              <span>Every company.</span> <span>Every exam day.</span>
            </h1>
            <p className="definition">
              MYCURE is clinic management software for providers that run annual physical exams (APE) and pre-employment medical exams
              (PEME) for employer clients. It covers client company accounts, exam stations with their own queues and a statement for each
              company. Exam groups, reports and two-step report sign-off come with Physical exams (APE/PEME).
            </p>
            <div className="prose">
              <p>
                Your client companies send their employees in batches: new hires one week, a whole office's annual exams the next. Each
                company wants its people seen, its reports signed off and a bill for its share.
              </p>
            </div>
            <p className="note">Physical exams (APE/PEME) and Laboratory are add-on modules.</p>
            <DemoCta />
          </div>
          <figure className="sub-hero-media">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/exam-registration-v2.jpg"
                width={1915}
                height={821}
                loading="eager"
                decoding="async"
                alt="AI illustration: A registration clerk checks an employee in while examination stations remain visible beyond."
              />
              <span className="photo-label">AI ILLUSTRATION</span>
            </div>
            <figcaption>A colleague checking an employee in at registration.</figcaption>
          </figure>
        </div>
      </SubHero>

      <Block labelledBy="h-exams">
        <h2 className="display d-m" id="h-exams">
          Exam days, station by station.
        </h2>
        <p className="definition">
          An APE is the annual physical exam a company gives its employees each year. A PEME is the pre-employment medical exam a new hire
          takes before starting work.
        </p>
        <div className="prose">
          <p>
            On exam day, employees arrive in waves between shifts and meetings. At registration, a colleague checks each employee in once,
            and MYCURE sets out their route through the exam stations. Each station keeps its own queue and TV board. Doctors write reports
            from APE and PEME templates, and each report goes through evaluation and checking before it is marked complete.
          </p>
        </div>
        <Points>
          <Point term="Client companies">Each company the clinic serves is set up as a client account.</Point>
          <Point term="Group progress">Clinic staff see which exams in each company group are done and which are pending.</Point>
          <Point term="Report lists">Filter and export lists of exam reports by period, status and doctor.</Point>
          <Point term="Station times">Review wait and service time at each station.</Point>
          <Point term="Walk-in exams">Employees who come on their own are handled as walk-in exams, outside a company group.</Point>
          <Point term="Printing">Print each APE alone or with its finalized lab and imaging results.</Point>
        </Points>
        <p className="note">
          Company groups, exam report templates, sign-off, report lists, walk-in exams and APE printing come with Physical exams (APE/PEME).
          Queueing is a Core module. Some stations, such as the lab, run in their own module.
        </p>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Employees are added to a company group one by one from existing patient records.</li>
            <li>
              You can import an employee list by CSV first. The import does not detect duplicates, so prepare the list before importing.
            </li>
            <li>APE reports print one at a time. There is no bulk printing of APE reports.</li>
          </ul>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how Patient Flow works</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-lab">
        <h2 className="display d-m" id="h-lab">
          The lab, alongside the stations.
        </h2>
        <div className="prose">
          <p>
            When an exam package includes lab tests, the lab runs alongside the exam stations. With Laboratory, the lab prints specimen
            labels, and each test records who verified it and who finalized it. Clinic staff can tick a batch of lab orders and print them
            in one job. Finalized results can then print with each employee's APE.
          </p>
        </div>
        <Points>
          <Point term="Specimen labels">Set your specimen ID format and print barcode or detailed labels.</Point>
          <Point term="Packages">Set up lab and imaging packages.</Point>
          <Point term="Lab order printing">Tick lab orders and print them together, one order per sheet.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>MYCURE does not email or text lab results.</li>
            <li>There is no quality-control charting.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-statements">
        <h2 className="display d-m" id="h-statements">
          A statement for each payer.
        </h2>
        <div className="prose">
          <p>
            At month end, the company asks what it owes. Billing prepares a statement of account for the company: a bill that lists only the
            charges the company covers. When an HMO (a health plan that pays for its members' care) covers part of a visit, the HMO gets its
            own statement for its share, and the patient pays the rest.
          </p>
        </div>
        <p className="note">A service can carry coverage agreed with each company or HMO, as an amount or a percentage.</p>
        <WorthKnowing title="Worth knowing">
          <p>Coverage is set by staff. There is no HMO system integration.</p>
        </WorthKnowing>
      </Block>

      <Block light label="Company clinics">
        <p className="note">
          Run a clinic for a company's employees every day? <TextLink href="/company-clinics">See Company clinics</TextLink>
        </p>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Run exam stations, each with its own queue",
            "Track exam completion per company group and export report lists",
            "Print each APE with its finalized lab and imaging results",
            "Prepare a statement for each company and each HMO",
            "Print a batch of lab orders in one job",
          ]}
          doesNot={[
            "Connect to HMO systems",
            "Bulk-print APE reports",
            "Import an employee list straight into a company group",
            "Detect duplicates when an employee list is imported",
            "Email exam reports",
            "Send appointment reminders",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="What is the difference between an APE and a PEME?">
            <p>
              An APE is the annual physical exam a company gives its current employees. A PEME is the pre-employment medical exam a new hire
              takes before starting work. In MYCURE, both use report templates and the same two-step sign-off.
            </p>
          </FaqItem>
          <FaqItem q="Can the clinic bill each company separately?">
            <p>
              Yes. Each company gets a statement of account listing only the charges it covers. An HMO covering part of the same visit gets
              its own statement for its share.
            </p>
          </FaqItem>
          <FaqItem q="How does the clinic know which employees have finished their exams?">
            <p>
              Clinic staff see which exams in each company group are done and which are pending, and can export lists of exam reports by
              period, status and doctor.
            </p>
          </FaqItem>
          <FaqItem q="Can we print all of a company's exam reports at once?">
            <p>
              No. APE reports print one at a time, alone or with their finalized lab and imaging results. Lab orders, by contrast, can be
              ticked and printed in one job.
            </p>
          </FaqItem>
          <FaqItem q="Does the clinic need internet on exam day?">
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
