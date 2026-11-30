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

export const metadata = pageMetadata("/modules/physical-exams")

export default function Page() {
  return (
    <InnerLayout route="/modules/physical-exams">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Physical exams (APE/PEME)"],
          ]}
        />
        <p className="kicker">Physical exams (APE/PEME)</p>
        <h1 className="display page-title pair" id="h-page">
          <span>APE and PEME reports,</span> <span>checked and printed.</span>
        </h1>
        <p className="definition">
          Physical exams (APE/PEME) is the module in MYCURE's clinic management software for the report side of annual physical exams (APE)
          and pre-employment medical exams (PEME): report templates, a two-step review, print versions, certificates and each company
          group's progress.
        </p>
        <div className="prose">
          <p>
            A company's employees finished their exams last week. Each one now needs a written report, a review before it is marked
            Completed and a printed copy, and the company wants to know whose reports are ready.
          </p>
        </div>
        <p className="note">Physical exams is for clinics that run APE and PEME exams for client companies or for walk-in patients.</p>
        <p className="note">Physical exams, Laboratory and Imaging are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-templates">
        <h2 className="display d-m" id="h-templates">
          Start each report from a template.
        </h2>
        <div className="prose">
          <p>
            A pre-employment exam and a return-to-work exam ask for different things. In MYCURE, the doctor starts each report from a
            template made for that exam, and the clinic can shape its own.
          </p>
        </div>
        <Points>
          <Point term="Presets">
            Start from five report presets: Standard PEME, APE, Executive Check-up, Return-to-Work and Pre-Deployment/Overseas.
          </Point>
          <Point term="Your own templates">
            Edit a template in a word-processor-style editor, with placeholders for the patient's and the company's details.
          </Point>
          <Point term="Certificates">
            Certificate presets include pre-employment fitness, return to work, APE summary, travel, diving and sports clearance.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>There is no seafarer-specific exam form. The Pre-Deployment/Overseas preset is a general one.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-review">
        <h2 className="display d-m" id="h-review">
          Evaluated, checked, then Completed.
        </h2>
        <div className="prose">
          <p>
            Before a report goes out, the clinic wants it reviewed twice. In MYCURE, each report carries a status, and the report lists show
            where each report stands.
          </p>
        </div>
        <Points>
          <Point term="Status">Each report moves from In Progress to For Evaluation, For Checking and Completed.</Point>
          <Point term="Report lists">
            See a list of finalized APEs, or of every APE report, by period, status and doctor, and export it.
          </Point>
          <Point term="Walk-in exams">Exams that are not part of a company group have their own list.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of an APE report in the exam workspace, showing its sign-off status, will go here.
          </Placeholder>
          <figcaption>Each report moves from In Progress to For Evaluation, For Checking and Completed.</figcaption>
        </figure>
      </Block>

      <Block labelledBy="h-printing">
        <h2 className="display d-m" id="h-printing">
          The version each reader needs.
        </h2>
        <div className="prose">
          <p>
            The employee's file needs the full picture; another copy may only need the exam itself. In MYCURE, staff choose what prints with
            each APE report.
          </p>
        </div>
        <Points>
          <Point term="APE only">Print the APE report on its own.</Point>
          <Point term="With results">Print it together with the employee's finalized lab and imaging results.</Point>
          <Point term="Watermark">Print with or without a watermark.</Point>
          <Point term="Claim stub">Print a claim stub for the report.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>APE reports print one at a time. MYCURE does not bulk-print them.</li>
            <li>MYCURE does not email exam reports.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-groups">
        <h2 className="display d-m" id="h-groups">
          Who has finished, company by company.
        </h2>
        <div className="prose">
          <p>
            Midway through exam season, a company's HR asks how many of its people are finished. In MYCURE, each company group shows every
            employee as completed or not.
          </p>
        </div>
        <Points>
          <Point term="Groups">
            Create a group for a client company with a start date, an end date and an exam package, then pick the patients to include one by
            one from existing records.
          </Point>
          <Point term="Employee list">
            Import your employee list into the patient list by CSV, then pick those patients into the group.
          </Point>
          <Point term="Progress">A group lists each employee as completed or not completed, with a count of their reports.</Point>
          <Point term="Delivery">
            Select completed employees to record delivery acknowledgement and the delivery date on their APE reports. This records delivery;
            it does not print the reports.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>
            Each imported row creates a new patient, and duplicates are not detected. Check the list against patients already on file before
            importing.
          </p>
        </WorthKnowing>
      </Block>

      <Block label="Corporate exams">
        <p className="note">
          Exam-day stations, queues and company statements are covered on their own page:{" "}
          <TextLink href="/corporate">Corporate exams</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>APE reports print one at a time. MYCURE does not bulk-print them.</li>
            <li>MYCURE does not email exam reports.</li>
            <li>There is no employer portal or shareable company report.</li>
            <li>
              Employees are picked into a company group one by one from patient records. An employee list cannot be imported straight into a
              group.
            </li>
            <li>MYCURE does not produce DOLE reports such as the AMR, WAIR or AEDR.</li>
            <li>Physical exams is part of MYCURE's clinic management software, not a separate occupational health system.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Start APE and PEME reports from five presets or your own templates (Physical exams)",
            "Take each report through evaluation and checking before it is marked Completed (Physical exams)",
            "Print an APE alone or with finalized lab and imaging results, with or without a watermark (Physical exams; results need Laboratory or Imaging)",
            "Show which employees in a company group are completed (Physical exams)",
            "List and export exam reports by period, status and doctor (Physical exams)",
            "Offer fitness and medical certificate presets",
          ]}
          doesNot={[
            "Bulk-print APE reports",
            "Email exam reports",
            "Offer an employer portal or shareable company report",
            "Load an employee list directly into a company group",
            "Print a routing slip",
            "Produce DOLE reports (AMR, WAIR, AEDR)",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does MYCURE come with APE and PEME report templates?">
            <p>
              Yes, in the Physical exams module. There are five presets, Standard PEME, APE, Executive Check-up, Return-to-Work and
              Pre-Deployment/Overseas, and you can edit your own templates.
            </p>
          </FaqItem>
          <FaqItem q="Is each report checked before it is marked Completed?">
            <p>Yes, in the Physical exams module. Each report moves from In Progress to For Evaluation, For Checking and Completed.</p>
          </FaqItem>
          <FaqItem q="Can MYCURE email reports to the company or the employee?">
            <p>
              No. MYCURE does not email exam reports. With Physical exams, each report can be printed alone or with its finalized lab and
              imaging results.
            </p>
          </FaqItem>
          <FaqItem q="Can the company see its employees' results online?">
            <p>
              No. There is no employer portal or shareable company report. With Physical exams, clinic staff see each company group's
              progress in MYCURE.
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
