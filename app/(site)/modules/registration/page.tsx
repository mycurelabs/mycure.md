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

export const metadata = pageMetadata("/modules/registration")

export default function Page() {
  return (
    <InnerLayout route="/modules/registration">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Registration"],
          ]}
        />
        <p className="kicker">Registration</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Register new and</span> <span>returning patients.</span>
        </h1>
        <p className="definition">
          Registration is the module in MYCURE's clinic management software where patient records start: at the front desk, at the self
          check-in kiosk, or from a patient list you import by CSV.
        </p>
        <div className="prose">
          <p>
            The front desk registers a first-time patient while a returning one checks in at the kiosk. Over the months, the same person can
            end up with two records.
          </p>
        </div>
        <p className="limit-line">Registration is for clinics that register patients at a front desk or a self check-in kiosk.</p>
        <p className="note">Registration is a Core module, part of each site's price.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-form">
        <h2 className="display d-m" id="h-form">
          The fields your front desk fills in.
        </h2>
        <div className="prose">
          <p>Each clinic asks for different details at the desk, and some must never be left blank.</p>
        </div>
        <Points>
          <Point term="Form fields">Your admin picks which fields the registration form shows.</Point>
          <Point term="Required fields">Your admin also picks which of those fields are required.</Point>
          <Point term="Patient List">Each registered patient appears in the Patient List.</Point>
          <Point term="Tags">Set up tags that classify your patients.</Point>
          <Point term="Several stops">
            For a visit with several stops, one check-in at registration sets the route through the stations.
          </Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the registration form field settings will go here.
          </Placeholder>
          <figcaption>Your admin picks which fields the registration form shows.</figcaption>
        </figure>
      </Block>

      <Block light labelledBy="h-kiosk">
        <h2 className="display d-m" id="h-kiosk">
          Kiosk fields for new and follow-up patients.
        </h2>
        <div className="prose">
          <p>A first-time patient and a patient back for a follow-up stand at the same kiosk.</p>
        </div>
        <Points>
          <Point term="Self check-in">Patients can check themselves in at a kiosk.</Point>
          <Point term="New and follow-up">Set separate kiosk form fields for new patients and for follow-up patients.</Point>
          <Point term="HMO details">The kiosk collects the patient's HMO details and can assign a default HMO.</Point>
          <Point term="Consent">
            Patients sign consent on a signature pad. Consent presets include photography and media consent and procedure consent.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Booked patients do not check in at the kiosk or by QR code. The kiosk does not look up bookings.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-import">
        <h2 className="display d-m" id="h-import">
          Bring in your patient list, then merge duplicates.
        </h2>
        <div className="prose">
          <p>A clinic moving to MYCURE brings its patient list in a spreadsheet.</p>
        </div>
        <Points>
          <Point term="Import">Import your patient list by CSV.</Point>
          <Point term="New records">Every row creates a new patient.</Point>
          <Point term="Merge">From a patient's page, pick duplicate records and merge them into the patient you keep.</Point>
          <Point term="What moves">
            Records, visits, invoices, payments, lab and imaging orders and coverages move to the kept patient.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>MYCURE does not find duplicates for you, and an import does not check for them. Staff choose the records to merge.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-daily">
        <h2 className="display d-m" id="h-daily">
          The day's visits and cancellations.
        </h2>
        <div className="prose">
          <p>At closing, the front desk lead checks the day's visits, who canceled and who left before being seen.</p>
        </div>
        <Points>
          <Point term="Daily report">See a daily report of visits.</Point>
          <Point term="Cancellations">List cancellations and patients who left unseen.</Point>
          <Point term="Export">Export the cancellation list.</Point>
        </Points>
      </Block>

      <Block label="Patient Flow">
        <p className="note">
          Queues, check-in and booking are covered on their own page: <TextLink href="/modules/patient-flow">Patient Flow</TextLink>.
          Booking is an add-on module.
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>
              MYCURE does not find duplicate patients for you. An import creates a new patient for every row and does not check for
              duplicates.
            </li>
            <li>Booked patients do not check in at the kiosk or by QR code, and the kiosk does not look up bookings.</li>
            <li>Registration is part of MYCURE's clinic management software, not a separate registration system.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Let patients check themselves in at a kiosk",
            "Collect HMO details at the kiosk",
            "Take consent on a signature pad",
            "Import a patient list by CSV",
            "Let your admin choose the registration form's fields, and which are required",
            "Merge duplicate patient records",
            "Set separate kiosk fields for new and follow-up patients",
            "List cancellations and patients who left unseen",
          ]}
          doesNot={[
            "Find duplicate patients automatically, or check an imported list for them",
            "Check in booked patients at the kiosk or by QR code, or look up bookings there",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can we choose what the registration form asks for?">
            <p>Yes. Your admin picks which fields the registration form shows and which of them are required.</p>
          </FaqItem>
          <FaqItem q="Does MYCURE catch duplicate patients?">
            <p>
              No. MYCURE does not find duplicates for you, and an import does not check for them. Staff can merge duplicate records from a
              patient's page.
            </p>
          </FaqItem>
          <FaqItem q="Can we import our existing patient list?">
            <p>Yes. Import your patient list by CSV. Every row creates a new patient.</p>
          </FaqItem>
          <FaqItem q="Can booked patients check in at the kiosk?">
            <p>No. Booked patients do not check in at the kiosk or by QR code, and the kiosk does not look up bookings.</p>
          </FaqItem>
          <FaqItem q="Does registration need internet?">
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
