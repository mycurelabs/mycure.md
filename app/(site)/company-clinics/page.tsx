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

export const metadata = pageMetadata("/company-clinics")

export default function Page() {
  return (
    <InnerLayout route="/company-clinics">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Company clinics"],
          ]}
        />
        <p className="kicker">Company clinics</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Every consult and</span> <span>every certificate.</span>
        </h1>
        <p className="definition">
          MYCURE is clinic management software for company clinics, the in-house clinics that companies run for their employees. It covers
          daily consults and fitness certificates, with the Inventory and Pharmacy modules for medicine stock and pharmacy logs.
        </p>
        <div className="prose">
          <p>
            Your company clinic may be one nurse, one room and a logbook. Every day brings walk-in consults, a fit-to-work certificate and a
            few medicines, and then exam season puts the whole company in line. In MYCURE, the nurse keeps each patient's record and issues
            certificates from the clinic's own templates.
          </p>
        </div>
        <p className="note">
          <TextLink href="/modules/inventory">Inventory</TextLink>, <TextLink href="/modules/pharmacy">Pharmacy</TextLink>, Analytics and
          Physical exams (APE/PEME) are add-on modules.
        </p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-day">
        <h2 className="display d-m" id="h-day">
          The clinic on an ordinary day.
        </h2>
        <div className="prose">
          <p>
            An employee comes in with a fever. The nurse writes up the consult in the patient's record. When the employee recovers, the
            clinic prints a return-to-work certificate from its own template.
          </p>
        </div>
        <Points>
          <Point term="Records">Consults written in SOAP or Classic views, in each patient's record.</Point>
          <Point term="Diagnosis codes">Look up ICD-10 codes while writing the consult.</Point>
          <Point term="Certificates">Presets for pre-employment fitness, return to work and APE summary, editable by your clinic.</Point>
          <Point term="Client companies">Each company the clinic serves is set up as a client account.</Point>
          <Point term="Medicine stock">Medicines show as available, expiring this month or expired.</Point>
          <Point term="Statements">
            Each company gets a statement of account listing only the charges it covers. Coverage is set by staff.
          </Point>
        </Points>
        <p className="note">Employees who walk in wait in the consultation queue, which can show on a TV display in the waiting area.</p>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how queues work</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-medicines">
        <h2 className="display d-m" id="h-medicines">
          Medicine stock and pharmacy logs.
        </h2>
        <div className="prose">
          <p>
            Before ordering more medicines, the nurse checks which ones are expiring. In MYCURE, each medicine shows as available, expiring
            this month or expired. With the Pharmacy module, the clinic keeps its prescription book, substitute dispensing log and dangerous
            drug log, each as a list staff can monitor.
          </p>
        </div>
        <WorthKnowing title="Worth knowing">
          <p>This page describes the pharmacy logs only. Ask in the demo about other pharmacy work.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-branches">
        <h2 className="display d-m" id="h-branches">
          More than one company clinic.
        </h2>
        <div className="prose">
          <p>
            If you run clinics for several companies or sites, add each clinic as a branch. Patient records are shared across your branches,
            and with Analytics, head office compares service activity by branch, month and year.
          </p>
        </div>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Analytics compare branches, not companies.</li>
            <li>It covers service activity, not every part of your operations.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-exams">
        <h2 className="display d-m" id="h-exams">
          When exam season comes.
        </h2>
        <p className="definition">
          An APE is the annual physical exam a company gives its employees each year. A PEME is the pre-employment medical exam a new hire
          takes before starting work.
        </p>
        <div className="prose">
          <p>
            Exam season brings the whole company to the clinic in a few busy weeks. With Physical exams (APE/PEME), the clinic runs exam
            days station by station. Employees who come on their own are handled as walk-in exams, outside a company group.
          </p>
        </div>
        <p className="uc-link">
          <TextLink href="/corporate">See how an exam day runs</TextLink>
        </p>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Keep consult records and issue certificates from your templates",
            "Track medicine stock and expiry (Inventory)",
            "Keep a prescription book, substitute dispensing log and dangerous drug log (Pharmacy)",
            "Prepare a statement for each company and each HMO",
            "Compare service activity across your branches (Analytics)",
          ]}
          doesNot={["Connect to HMO systems", "Compare service activity by company", "Send appointment reminders"]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can the clinic issue fit-to-work certificates?">
            <p>
              Yes. The clinic prints certificates from presets for pre-employment fitness, return to work and APE summary, and can edit each
              preset in its own templates.
            </p>
          </FaqItem>
          <FaqItem q="Can the clinic bill each company separately?">
            <p>
              Yes. Each company gets a statement of account listing only the charges it covers. An HMO covering part of the same visit gets
              its own statement for its share.
            </p>
          </FaqItem>
          <FaqItem q="We run clinics for more than one company. How does that work?">
            <p>
              Add each clinic as a branch. Patient records are shared across your branches, and with Analytics, head office compares service
              activity by branch, month and year. Analytics compare branches, not companies.
            </p>
          </FaqItem>
          <FaqItem q="Does MYCURE handle annual and pre-employment exams too?">
            <div>
              <p>Yes, in the Physical exams (APE/PEME) module.</p>
              <p>
                <TextLink href="/corporate">See how an exam day runs</TextLink>
              </p>
            </div>
          </FaqItem>
          <FaqItem q="Does the clinic need internet?">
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
