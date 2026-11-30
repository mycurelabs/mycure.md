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

export const metadata = pageMetadata("/clinics")

export default function Page() {
  return (
    <InnerLayout route="/clinics">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Multi-branch clinic networks"],
          ]}
        />
        <div className="sub-hero-grid">
          <div className="sub-hero-text">
            <p className="kicker">Multi-branch clinic networks</p>
            <h1 className="display page-title pair" id="h-page">
              <span>Many branches.</span> <span>One system.</span>
            </h1>
            <p className="definition">
              MYCURE is multi-branch clinic management software for clinic networks, including HMO-owned networks and multispecialty chains.
              Branches share one patient record, and with Analytics, head office compares service activity across branches.
            </p>
            <div className="prose">
              <p>
                You answer for clinics in more than one place. Each branch has its own front desk, its own doctors and its own payers, and
                the network picture has to come from somewhere.
              </p>
            </div>
            <p className="note">
              Analytics, Laboratory, Imaging, Inventory, Booking and Team chat are add-on modules. Head office sees every branch without
              Maestro.
            </p>
            <DemoCta />
          </div>
          <figure className="sub-hero-media">
            <div className="photo r-16x9">
              <img
                src="/site/assets/images/network-head-office-v2.jpg"
                width={1914}
                height={822}
                loading="eager"
                decoding="async"
                alt="AI illustration: An operations manager and analyst review branch service information together."
              />
              <span className="photo-label">AI ILLUSTRATION</span>
            </div>
            <figcaption>Colleagues reviewing branch service information.</figcaption>
          </figure>
        </div>
      </SubHero>

      <Block labelledBy="h-walkin">
        <h2 className="display d-m" id="h-walkin">
          A patient you have not met here before.
        </h2>
        <div className="prose">
          <p>
            A patient walks into a branch they have never visited. The front desk finds them in the patient list, which shows the branch
            they last visited. They join the consult queue, and the doctor writes up the visit in the patient's record.
          </p>
        </div>
        <Points>
          <Point term="Shared patient record">
            Each patient's record is shared across your branches, and the patient list shows each patient's last-visit branch.
          </Point>
          <Point term="Station queues">
            Registration, consultation, lab, imaging and procedures each keep their own queue and TV display.
          </Point>
          <Point term="Specialty views">Doctors write consults in SOAP, Classic or Pedia view, with a growth chart for children.</Point>
          <Point term="Diagnosis codes">Doctors look up ICD-10 codes for each diagnosis.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>The patient record is shared across branches. Encounter charts are not.</li>
            <li>Queueing is a Core module. Some stations, such as the lab, run in their own module.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-billing">
        <h2 className="display d-m" id="h-billing">
          A statement for each payer.
        </h2>
        <div className="prose">
          <p>
            At the cashier, one visit may be covered by an HMO, a company and the patient. The billing colleague needs each payer's share
            kept apart. In MYCURE, each payer gets its own statement of account with only its share.
          </p>
        </div>
        <Points>
          <Point term="HMO coverage">Add HMOs from a directory and set coverage per service for each HMO.</Point>
          <Point term="Company contracts">
            A service can carry coverage set per company, HMO or government contract, as an amount or a percentage.
          </Point>
          <Point term="HMO billing report">See every HMO-covered item by period, and export it.</Point>
          <Point term="Doctor fees">Set commission rules per service and per doctor, and review doctor billings.</Point>
          <Point term="At the cashier">Promos, credits, gift certificates and SC/PWD discount codes at the cashier.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Coverage is set by staff.</li>
            <li>There is no HMO system integration.</li>
            <li>Letters of authorization stay on your existing process.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-stock">
        <h2 className="display d-m" id="h-stock">
          When one branch runs low.
        </h2>
        <div className="prose">
          <p>
            A branch pharmacist needs a medicine that another branch has on the shelf. With{" "}
            <TextLink href="/modules/inventory">Inventory</TextLink>, the pharmacist requests the stock in MYCURE, and the other branch
            fulfills the request. Each stock room also shows what is expiring this month.
          </p>
        </div>
        <Points>
          <Point term="Purchase orders">Create and manage purchase orders in inventory.</Point>
          <Point term="Transfers">Request stock from another stock room or branch; the other side fulfills it.</Point>
          <Point term="Expiry">Stock shows as available, expiring this month or expired.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Stock is not picked by earliest expiry. There is no FEFO picking.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-referrals">
        <h2 className="display d-m" id="h-referrals">
          The next appointment may be at another branch.
        </h2>
        <div className="prose">
          <p>
            A patient needs a visit at a different location. Your front desk can book the referral into that branch, with the patient record
            shared across your network. The receiving branch sees it as an incoming referral.
          </p>
        </div>
        <figure className="page-fig">
          <div className="photo r-16x9">
            <img
              src="/site/assets/images/clinic-branch-referral-wide-v2.jpg"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              alt="AI illustration: A patient discusses a visit at another branch with a front-desk colleague in an airy clinic reception area."
            />
            <span className="photo-label">AI ILLUSTRATION</span>
          </div>
          <figcaption>A front-desk colleague arranging a visit at another branch.</figcaption>
        </figure>
        <p className="note">Colleagues can message each other inside MYCURE with Team chat.</p>
        <WorthKnowing title="Worth knowing">
          <p>Branch referrals need the Booking module.</p>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules/patient-flow">See how Patient Flow works</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-headoffice">
        <h2 className="display d-m" id="h-headoffice">
          Closer to every branch.
        </h2>
        <div className="prose">
          <p>
            At head office, you answer for more than one location. Review service activity by branch, month and year, while your branches
            work with shared patient records.
          </p>
        </div>
        <p className="note">Service activity for every branch in your network, in one view.</p>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Analytics compares branches, not companies.</li>
            <li>It covers service activity, not every part of your operations.</li>
          </ul>
        </WorthKnowing>
        <p className="note">Head-office visibility does not require Maestro.</p>
      </Block>

      <Block light labelledBy="h-maestro">
        <p className="kicker">Maestro</p>
        <h2 className="display d-m" id="h-maestro">
          Keep working locally when the internet drops.
        </h2>
        <div className="prose">
          <p>
            With Maestro, a site's team can keep registering patients and updating records on the site's local network when its internet
            drops, from a desktop server at the site with backup and restore. Maestro is optional and priced separately. The desktop server,
            local power and the site's network must remain available. Server requirements and responsibilities are confirmed during scoping.
            Sites without Maestro need an internet connection.
          </p>
        </div>
        <p className="uc-link">
          <TextLink href="/maestro">See how Maestro works</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-modules">
        <h2 className="display d-m" id="h-modules">
          The modules a clinic network runs on.
        </h2>
        <div className="prose">
          <p>MYCURE's Core modules are Registration, Patient records, Billing and cashier, and Queueing.</p>
        </div>
        <Points>
          <Point term="Core modules">Registration, Patient records, Billing and cashier, Queueing.</Point>
          <Point term="Add-on modules">
            Booking (part of Patient Flow), Laboratory, Physical exams (APE/PEME), Dental, Inventory, Analytics, Team chat.
          </Point>
        </Points>
        <p className="note">Pricing is per site and per module.</p>
        <p className="uc-link">
          <TextLink href="/modules">See all modules</TextLink>
        </p>
      </Block>

      <Block light label="What MYCURE does and does not do">
        <Scope
          does={[
            "Share each patient's record across your branches",
            "Book a patient into another branch (Booking)",
            "Prepare a statement for each HMO and each company",
            "Set doctor fee rules per service and per doctor",
            "Transfer stock between branches and track expiry (Inventory)",
            "Compare service activity across branches by month and year (Analytics)",
          ]}
          doesNot={[
            "Share encounter charts across branches",
            "Connect to HMO systems or handle letters of authorization",
            "Pick stock by earliest expiry",
            "Compare companies in analytics",
            "Send appointment reminders or offer telehealth",
          ]}
        />
      </Block>

      <Block labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does a patient's record follow them between branches?">
            <p>
              Yes. Each patient's record is shared across your branches, and the patient list shows the branch they last visited. Encounter
              charts are not shared across branches.
            </p>
          </FaqItem>
          <FaqItem q="Can MYCURE bill HMOs and companies for the same visit?">
            <p>
              Yes. One visit can be covered by a company, an HMO and the patient, and each payer gets a statement with only its share.
              Coverage is set by staff. There is no HMO system integration.
            </p>
          </FaqItem>
          <FaqItem q="Can our branches move stock to each other?">
            <p>
              Yes, in the Inventory module. A branch requests stock from another stock room or branch, and the other side fulfills the
              request.
            </p>
          </FaqItem>
          <FaqItem q="Does head office need Maestro to see every branch?">
            <p>
              No. Head office sees every branch without Maestro. If a site's own internet connection drops,{" "}
              <TextLink href="/maestro">Maestro</TextLink> lets that site's team keep registering patients and updating records on the
              site's local network. Maestro is optional and priced separately. Maestro works site by site. Sites without Maestro need an
              internet connection.
            </p>
          </FaqItem>
          <FaqItem q="How is MYCURE priced for a network?">
            <p>
              Per site and per module. Book a demo to discuss the modules and workflows your team needs, and we'll follow up with{" "}
              <TextLink href="/pricing">pricing for your network</TextLink>.
            </p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-18">18 November 2026</Reviewed>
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
