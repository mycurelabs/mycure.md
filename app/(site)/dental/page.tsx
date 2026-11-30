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

export const metadata = pageMetadata("/dental")

export default function Page() {
  return (
    <InnerLayout route="/dental">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Dental clinics"],
          ]}
        />
        <div className="sub-hero-grid">
          <div className="sub-hero-text">
            <p className="kicker">Dental clinics</p>
            <h1 className="display page-title pair" id="h-page">
              <span>Pick up where the</span> <span>last visit left off.</span>
            </h1>
            <p className="definition">
              MYCURE is clinic management software for dental clinics: dental charting at each visit, and a patient record shared across
              your branches.
            </p>
            <div className="prose">
              <p>
                A patient returns for a dental visit. The dentist reviews the chart and records today’s findings. Reception handles the next
                appointment and payment.
              </p>
            </div>
            <p className="note">Dental, Booking and Online booking are add-on modules.</p>
            <DemoCta />
          </div>
          <figure className="sub-hero-media">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/dental-record-review-wide-v2.jpg"
                width={1672}
                height={941}
                loading="eager"
                decoding="async"
                alt="AI illustration: A dentist and dental assistant review a record at a consultation desk, with the unused dental chair and full room in view."
              />
              <span className="photo-label">AI ILLUSTRATION</span>
            </div>
            <figcaption>A dental team reviewing the record before the next visit.</figcaption>
          </figure>
        </div>
      </SubHero>

      <Block labelledBy="h-charting">
        <h2 className="display d-m" id="h-charting">
          Dental charting at each visit.
        </h2>
        <div className="prose">
          <p>Use dental charts alongside patient records shared across your clinic network.</p>
        </div>
        <Points>
          <Point term="Dental charting">Dental charting alongside the shared patient record.</Point>
          <Point term="Shared patient record">
            Each patient's record is shared across your branches, and the patient list shows each patient's last-visit branch.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>The patient record is shared across branches. Encounter charts are not.</li>
            <li>Confirm which modules you need during the demo.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-booking">
        <h2 className="display d-m" id="h-booking">
          From the booking to the chair.
        </h2>
        <div className="prose">
          <p>
            Some patients book online. Others walk in. When a booked patient arrives, the front desk opens the confirmed booking and checks
            them in. MYCURE finds or creates the patient, opens the visit and adds them to the chosen queue.
          </p>
        </div>
        <p className="note">Your clinic and each doctor can have a public profile page where patients book online.</p>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>A booking does not reserve a place in the queue, and booked patients get no priority.</li>
            <li>MYCURE does not send appointment reminders.</li>
          </ul>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how Patient Flow works</TextLink>
        </p>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Keep dental charts alongside the shared patient record (Dental)",
            "Share each patient's record across your branches",
            "Take online bookings from public profile pages (Online booking)",
            "Let staff check a booked patient into the queue (Booking)",
          ]}
          doesNot={["Share encounter charts across branches", "Give booked patients priority", "Send appointment reminders"]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does a patient's dental chart follow them to another branch?">
            <p>No. The patient record is shared across branches. Encounter charts are not.</p>
          </FaqItem>
          <FaqItem q="Can patients book online?">
            <p>Yes, in the Online booking module. Your clinic and each doctor can have a public profile page where patients book online.</p>
          </FaqItem>
          <FaqItem q="Does MYCURE send appointment reminders?">
            <p>No. MYCURE does not send appointment reminders.</p>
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
