import {
  Block,
  Crumbs,
  DemoCta,
  Faq,
  FaqItem,
  InnerLayout,
  Placeholder,
  Reviewed,
  Scope,
  SubHero,
  TextLink,
  WorthKnowing,
} from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/modules/patient-flow")

export default function Page() {
  return (
    <InnerLayout route="/modules/patient-flow">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Patient Flow"],
          ]}
        />
        <p className="kicker">Patient Flow</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Booked and walk-in,</span> <span>in the same queue.</span>
        </h1>
        <p className="definition">
          Patient Flow in MYCURE covers booking, check-in and queues: front-desk staff check booked patients into the same queue as
          walk-ins, with a self check-in kiosk and a queue for each station.
        </p>
        <div className="prose">
          <p>
            Some patients book online. Others walk in. By mid-morning, both are at your front desk. In MYCURE, they meet in one queue:
            front-desk staff check a booked patient in, and walk-ins check themselves in at the kiosk.
          </p>
        </div>
        <p className="limit-line">A booking does not reserve a place in the queue. Booked patients join the line like walk-ins.</p>
        <p className="note">Queueing is a Core module, part of each site's price. Booking and Online booking are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-core">
        <h2 className="display d-m" id="h-core">
          Queues are core. Booking is an add-on.
        </h2>
        <div className="prose">
          <p>
            Some clinics see only walk-ins. Others book most of their patients. In MYCURE, the queues and TV boards are part of Queueing,
            and the self check-in kiosk is part of Registration. Both are Core modules.
          </p>
        </div>
        <p className="note">Branch-to-branch referrals come with Booking.</p>
        <WorthKnowing>
          <p>Some stations, such as the lab, run in their own module.</p>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules">See all modules</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-booking">
        <h2 className="display d-m" id="h-booking">
          Patients book from your profile pages.
        </h2>
        <div className="prose">
          <p>
            Your clinic and each doctor can have a public profile page where patients book online. Your front desk can also book a patient
            into another branch, which sees the incoming referral.
          </p>
        </div>
        <WorthKnowing>
          <p>MYCURE does not send appointment reminders.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-checkin">
        <h2 className="display d-m" id="h-checkin">
          From the front desk or the kiosk.
        </h2>
        <div className="prose">
          <p>
            When a booked patient arrives, the front desk opens the confirmed booking and checks them in. MYCURE finds or creates the
            patient, opens the visit and adds them to the chosen queue. A walk-in patient uses the kiosk instead: they choose a service,
            fill in their details, read the clinic's privacy notice, sign consent on the signature pad and can enter their HMO details.
          </p>
        </div>
        <p className="note">
          Consent forms start from presets your clinic can edit, including procedure consent and a data privacy consent.
        </p>
        <WorthKnowing>
          <p>The kiosk does not look up bookings, and there is no QR check-in.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-stations">
        <h2 className="display d-m" id="h-stations">
          A queue for every station.
        </h2>
        <div className="prose">
          <p>
            Registration, consultation, lab, imaging and procedures each keep their own queue, each with its own TV display in the waiting
            area. A scrolling banner on the board can show the clinic's messages.
          </p>
        </div>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the station queues will go here.
          </Placeholder>
          <figcaption>
            Registration, consultation, lab, imaging and procedures each keep their own queue, each with its own TV display in the waiting
            area.
          </figcaption>
        </figure>
        <p className="note">
          For a patient with several stops, such as an exam day, one check-in sets out the route through the stations. Staff see every
          active journey, move a patient, remove a station or stop the journey.
        </p>
        <p className="note">Review wait and service time at each step.</p>
        <WorthKnowing>
          <ul>
            <li>Some stations, such as the lab, run in their own module.</li>
            <li>A procedure queue lines patients up for each visit. MYCURE does not track sessions across a course of treatments.</li>
          </ul>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/corporate">See how an exam day runs</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>A booking does not reserve a place in the queue, and booked patients get no priority.</li>
            <li>The kiosk does not look up bookings, and there is no QR check-in.</li>
            <li>MYCURE does not send appointment reminders.</li>
            <li>MYCURE does not track sessions across a course of treatments.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block rule label="What MYCURE does and does not do">
        <Scope
          does={[
            "Take online bookings from public profile pages (Online booking)",
            "Let staff check a booked patient into the queue (Booking)",
            "Run a self check-in kiosk with consent and HMO details",
            "Keep a queue and TV display per station",
            "Record wait and service time at each step",
          ]}
          doesNot={[
            "Reserve a queue place for booked patients",
            "Give booked patients priority",
            "Look up bookings at the kiosk, or check in by QR",
            "Send appointment reminders",
            "Track sessions across a course of treatments",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="How does the queue kiosk work?">
            <p>
              A walk-in patient chooses a service, fills in their details, reads the clinic's privacy notice and signs consent on the
              signature pad. They then join the queue.
            </p>
          </FaqItem>
          <FaqItem q="Can each station have its own queue?">
            <p>Yes. Registration, consultation, lab, imaging and procedures each keep their own queue and TV display.</p>
          </FaqItem>
          <FaqItem q="Can the queue show on a TV?">
            <p>Yes. Each station's queue can show on a display board in the waiting area.</p>
          </FaqItem>
          <FaqItem q="Do booked patients skip the line?">
            <p>No. Front-desk staff check booked patients into the same queue as walk-ins, with no priority.</p>
          </FaqItem>
          <FaqItem q="Is booking part of Queueing?">
            <p>
              No. The queues and TV boards are part of Queueing, a Core module, and the kiosk is part of Registration, also a Core module.
              Booking and Online booking are add-on modules, and branch-to-branch referrals come with Booking.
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
