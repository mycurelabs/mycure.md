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

export const metadata = pageMetadata("/modules/pediatrics")

export default function Page() {
  return (
    <InnerLayout route="/modules/pediatrics">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Pediatrics"],
          ]}
        />
        <p className="kicker">Pediatrics</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Growth, vaccines</span> <span>and milestones.</span>
        </h1>
        <p className="definition">
          Pediatrics is the Pedia view in Patient records, part of MYCURE's clinic management software: doctors write a child's consult
          there, with a growth chart.
        </p>
        <div className="prose">
          <p>A parent brings a one-year-old in for a check-up and a vaccine.</p>
        </div>
        <p className="limit-line">Pediatrics is for clinics where doctors see children.</p>
        <p className="note">Pediatrics is part of Patient records, a Core module.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-growth">
        <h2 className="display d-m" id="h-growth">
          The visit's measurements, on a growth chart.
        </h2>
        <div className="prose">
          <p>
            At a check-up, the nurse or doctor weighs and measures the child. In MYCURE, the measurements go into the vitals, and the growth
            chart plots the visit's measurements against reference curves.
          </p>
        </div>
        <Points>
          <Point term="Pedia view">Write the child's consult in the Pedia view, with a growth chart.</Point>
          <Point term="Three tabs">The Pedia tab holds the growth chart, the vaccine grid and the milestones checklist.</Point>
          <Point term="Growth chart">
            The growth chart plots the visit's measurements against reference curves for boys or girls: height, weight, head circumference
            and BMI, by age from 0 to 63 months.
          </Point>
          <Point term="Head circumference">Record head circumference in centimeters with the vitals.</Point>
          <Point term="Past vitals">Review past vitals from every visit in the patient history, as a list.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the Pedia view with its growth chart will go here.
          </Placeholder>
          <figcaption>Write the child's consult in the Pedia view, with a growth chart.</figcaption>
        </figure>
        <WorthKnowing title="Worth knowing">
          <p>The growth chart shows the open visit's measurements only. It does not put several visits on one chart.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-vaccines">
        <h2 className="display d-m" id="h-vaccines">
          Each dose, recorded at the visit.
        </h2>
        <div className="prose">
          <p>
            The child gets a vaccine at the end of the check-up. In MYCURE, the doctor or nurse records each dose given at the visit on a
            vaccine grid.
          </p>
        </div>
        <Points>
          <Point term="Vaccine grid">
            Record each dose given at the visit on a grid of 15 vaccines, by dose: first, second, third and two boosters.
          </Point>
          <Point term="Dose details">
            For each dose, record the date, who gave it, the route, the lot number, the expiry date and notes.
          </Point>
          <Point term="All visits">See the child's vaccinations from all visits in the patient summary.</Point>
          <Point term="Print">Print one vaccination record at a time, with the clinic header, the patient's details and a signatory.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>MYCURE does not work out which vaccines are due or overdue, and it sends no reminders.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-milestones">
        <h2 className="display d-m" id="h-milestones">
          Milestones, birth history and consents.
        </h2>
        <div className="prose">
          <p>
            The pediatrician asks what the child can do now: sit, stand, say a few words. In MYCURE, the doctor ticks the milestones seen at
            the visit and keeps the child's birth history in the same record.
          </p>
        </div>
        <Points>
          <Point term="Milestones">
            Tick the milestones seen at the visit, in 22 age groups from newborn to 6 years, across gross motor, fine motor, language and
            personal-social.
          </Point>
          <Point term="Birth history">Record the method of delivery, the place, who attended, complications and notes.</Point>
          <Point term="Consent forms">Start from preset consent forms for pediatric treatment and for vaccination.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Only the milestones ticked at the open visit show. APGAR score and birth weight are written as free text.</p>
        </WorthKnowing>
      </Block>

      <Block light label="Patient records">
        <p className="note">
          The rest of the patient record is covered on its own page: <TextLink href="/modules/patient-records">Patient records</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>
              The growth chart, the vaccine grid and the milestones checklist show what was recorded at the open visit. Past vitals are
              listed in the patient history, and past vaccinations in the patient summary.
            </li>
            <li>MYCURE does not work out which vaccines are due or overdue, and it sends no reminders.</li>
            <li>
              The growth chart plots the visit's measurements against reference curves. It gives no percentile or z-score for the child, and
              nothing past 63 months.
            </li>
            <li>The growth chart does not print. Vaccination records print one at a time.</li>
            <li>There is no weight-based dosing calculator, feeding history or newborn screening record.</li>
            <li>Pediatrics is part of Patient records in MYCURE's clinic management software, not a separate pediatric system.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block rule label="What MYCURE does and does not do">
        <Scope
          does={[
            "Give doctors a Pedia view with a growth chart",
            "Share each patient's record across your branches",
            "Plot the visit's measurements against reference curves",
            "Record each dose given at the visit on a vaccine grid",
            "Show the child's vaccinations from all visits in the patient summary",
            "Tick the milestones seen at the visit",
          ]}
          doesNot={[
            "Work out which vaccines are due or overdue, or send reminders",
            "Put several visits on one growth chart",
            "Show percentiles or z-scores, or chart past 63 months",
            "Print the growth chart",
            "Offer a weight-based dosing calculator",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does it show a child's growth over several visits on one chart?">
            <p>
              No. The growth chart plots the open visit's measurements against reference curves. Past vitals from every visit are listed in
              the patient history.
            </p>
          </FaqItem>
          <FaqItem q="Does it remind parents when a vaccine is due?">
            <p>
              No. MYCURE does not work out which vaccines are due and sends no reminders. The patient summary lists the child's vaccinations
              from all visits.
            </p>
          </FaqItem>
          <FaqItem q="Is Pediatrics a separate add-on?">
            <p>No. Pediatrics is part of Patient records, a Core module.</p>
          </FaqItem>
          <FaqItem q="Is a child's record shared across our branches?">
            <p>Yes. Each patient's record is shared across your branches. Encounter charts are not.</p>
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
