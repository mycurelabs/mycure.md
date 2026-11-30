import {
  Closing,
  DemoCta,
  Hero,
  LandingLayout,
  Modules,
  Pillar,
  Placeholder,
  Problem,
  Proof,
  Start,
  TextLink,
  UseCase,
} from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/")

export default function Page() {
  return (
    <LandingLayout route="/">
      <Hero
        light
        id="hero"
        labelledBy="h-hero"
        after={
          <>
            <figure className="hero-fig rv">
              <img
                src="/site/assets/images/hero-clinic-lobby-supplied.webp"
                width={1672}
                height={941}
                fetchPriority="high"
                decoding="async"
                alt="AI illustration: A sunlit clinic lobby with patients waiting, colleagues at reception and doctors walking through the central aisle."
              />
              <figcaption>
                <span className="hero-tag">DRAFT IMAGE · AI ILLUSTRATION</span>
                <span className="vh">: Illustrative healthcare professionals; not a customer deployment.</span>
              </figcaption>
            </figure>
          </>
        }
      >
        <div className="hero-copy">
          <p className="label rv">Multi-branch clinic management software</p>
          <h1 id="h-hero" className="display d-xl rv pair">
            <span>Every branch connected.</span> <span>Each site works. Even offline.</span>
          </h1>
          <div className="rv">
            <p className="lede">
              A patient seen at one branch has the same patient record at another. With Analytics, you review each branch's service activity
              by month from head office. When a site's internet drops, its team can keep registering patients and updating records on the
              site's local network with Maestro.
            </p>
            <p className="hero-how">Maestro is optional and priced separately.</p>
            <DemoCta />
          </div>
        </div>
      </Hero>

      <Problem id="problem" labelledBy="h-problem">
        <h2 className="display d-l rv" id="h-problem">
          Your people work together. Their systems should too.
        </h2>
        <p className="lede rv">
          When each branch keeps its own records, bringing the picture together becomes another job. Another call. Another spreadsheet.
          Another detail for someone to follow up.
        </p>
        <p className="handover rv">Shared patient records. One view for head office. A statement for each payer.</p>
      </Problem>

      <UseCase rule id="maestro" labelledBy="h-maestro">
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-maestro">
            What makes MYCURE different?
          </h2>
          <p className="lede">Branches on one system are part of MYCURE. The rest comes with Maestro, optional for sites that need it.</p>
        </div>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>IMAGE PLACEHOLDER</b>
            <br />
            An ordinary desktop server on a back-office shelf at a provincial clinic branch, with the front desk at work beyond.
          </Placeholder>
        </figure>
        <ol className="steps rv" role="list">
          <li>
            <span className="n" aria-hidden="true">
              1
            </span>
            <div className="uc-limit">
              <h3>Keep working locally when the internet drops.</h3>
              <p>
                With Maestro, your team can use registration and patient records on PCs and tablets connected to the site's local network,
                even without internet. Changes sync when the connection returns. If the same entry is changed at the site and elsewhere in
                your network while the site is disconnected, only the later change is kept.
              </p>
            </div>
          </li>
          <li>
            <span className="n" aria-hidden="true">
              2
            </span>
            <div className="uc-limit">
              <h3>Connected, yet independent.</h3>
              <p>
                Your branches work on one system and share patient records. If a site's internet drops, that site can keep working on the
                site's local network with Maestro.
              </p>
            </div>
          </li>
          <li>
            <span className="n" aria-hidden="true">
              3
            </span>
            <div className="uc-limit">
              <h3>Front desk and clinical staff keep going.</h3>
              <p>
                With Maestro, while the site's internet is down, the front desk keeps registering patients and clinical staff keep updating
                patient records on the site's local network, all using the same patient records at the site. None of it needs typing in from
                paper later.
              </p>
            </div>
          </li>
        </ol>
        <p className="note rv">
          The desktop server, local power and the site's network must remain available. Server requirements and responsibilities are
          confirmed during scoping. Sites without Maestro need an internet connection.
        </p>
        <p className="uc-link rv">
          <TextLink href="/maestro">See how Maestro works</TextLink>
        </p>
      </UseCase>

      <Pillar
        light
        id="network"
        labelledBy="h-network"
        after={
          <>
            <figure className="photo r-21x9 rv bleed">
              <img
                src="/site/assets/images/network-head-office-v2.jpg"
                width={1914}
                height={822}
                loading="lazy"
                decoding="async"
                alt="AI illustration: An operations manager and analyst review branch service information together."
              />
              <figcaption className="photo-label">AI ILLUSTRATION</figcaption>
            </figure>
            <div className="wrap">
              <p className="handover rv">Service activity for every branch in your network, in one view.</p>
              <p className="note rv">Analytics is an add-on module. Head-office visibility does not require Maestro.</p>
            </div>
          </>
        }
      >
        <div className="head rv">
          <h2 className="display d-l" id="h-network">
            Closer to every branch.
          </h2>
          <p className="lede">
            At head office, you answer for more than one location. Review service activity by branch, month and year, while your branches
            work with shared patient records.
          </p>
        </div>
      </Pillar>

      <Pillar
        id="exams"
        labelledBy="h-exams"
        after={
          <>
            <figure className="photo r-21x9 rv bleed">
              <img
                src="/site/assets/images/exam-registration-v2.jpg"
                width={1915}
                height={821}
                loading="lazy"
                decoding="async"
                alt="AI illustration: A registration clerk checks an employee in while examination stations remain visible beyond."
              />
              <figcaption className="photo-label">AI ILLUSTRATION</figcaption>
            </figure>
            <div className="wrap">
              <p className="handover rv">
                When a visit is covered by a company, an HMO and the patient, each gets a statement for its own share.
              </p>
              <p className="note rv">Exam groups and reports come with Physical exams (APE/PEME), an add-on module.</p>
            </div>
          </>
        }
      >
        <div className="head rv">
          <h2 className="display d-l" id="h-exams">
            Many hands. One exam day.
          </h2>
          <p className="lede">
            At registration, a colleague checks an employee in. The check-in creates a journey through the exam stations, each with its own
            queue. Reports move through evaluation and checking before completion.
          </p>
        </div>
      </Pillar>

      <UseCase rule id="clinics" labelledBy="h-clinics">
        <p className="kicker rv">Multi-branch clinic networks</p>
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-clinics">
            The next appointment may be at another branch.
          </h2>
          <p className="lede">
            A patient needs a visit at a different location. Your front desk can book the referral into that branch, with the patient record
            shared across your network.
          </p>
        </div>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>IMAGE PLACEHOLDER</b>
            <br />A front-desk colleague at a mall-based multispecialty clinic arranges a patient's visit at another branch.
          </Placeholder>
        </figure>
        <div className="uc-body rv">
          <div>
            <p className="uc-large">In billing, colleagues prepare a statement for each HMO's share of the visit.</p>
            <p className="note">Booking is an add-on module.</p>
          </div>
          <div className="uc-limit">
            <h3>Worth knowing</h3>
            <p>
              Branch referrals need the Booking module. Coverage is set by staff. There is no HMO system integration. Letters of
              authorization stay on your existing process.
            </p>
          </div>
        </div>
        <p className="uc-link rv">
          <TextLink href="/clinics">See MYCURE for clinic networks</TextLink>
        </p>
      </UseCase>

      <UseCase rule id="corporate" labelledBy="h-corporate">
        <p className="kicker rv">Corporate exams</p>
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-corporate">
            An exam day, seen employee by employee.
          </h2>
          <p className="lede">
            A company sends its people for their exams. For the clinic colleague coordinating the group, the group view shows who has
            completed the exam and who is still pending.
          </p>
        </div>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>IMAGE PLACEHOLDER</b>
            <br />A clinic colleague at a large exam center reviews the group's progress while employees wait between stations.
          </Placeholder>
        </figure>
        <div className="uc-body rv">
          <div>
            <p className="uc-large">Exam groups and reports come with Physical exams (APE/PEME).</p>
            <p className="note">Physical exams (APE/PEME) is an add-on module.</p>
          </div>
          <div className="uc-limit">
            <h3>Worth knowing</h3>
            <p>
              Company groups require manual patient selection. Patient imports do not detect duplicates; prepare the list before importing.
            </p>
          </div>
        </div>
        <p className="uc-link rv">
          <TextLink href="/corporate">See MYCURE for corporate exams</TextLink>
        </p>
      </UseCase>

      <UseCase rule id="company-clinics" labelledBy="h-company-clinics">
        <p className="kicker rv">Company clinics</p>
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-company-clinics">
            Every consult and every certificate.
          </h2>
          <p className="lede">
            Your company clinic may be one nurse, one room and a logbook. In MYCURE, the nurse keeps each patient's record and issues
            certificates from the clinic's own templates.
          </p>
        </div>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>IMAGE PLACEHOLDER</b>
            <br />A company nurse sees an employee in a one-room clinic inside a factory's office building.
          </Placeholder>
        </figure>
        <div className="uc-body rv">
          <div>
            <p className="uc-large">
              With the Pharmacy module, your clinic keeps its prescription book, substitute dispensing log and dangerous drug log, each as a
              list staff can monitor.
            </p>
            <p className="note">Pharmacy is an add-on module.</p>
            <p className="note">If you run clinics for several companies or sites, add each clinic as a branch.</p>
          </div>
          <div className="uc-limit">
            <h3>Worth knowing</h3>
            <p>Pharmacy covers the three logs named above, plus senior citizen and PWD logsheets for medicines.</p>
          </div>
        </div>
        <p className="uc-link rv">
          <TextLink href="/company-clinics">See MYCURE for company clinics</TextLink>
        </p>
      </UseCase>

      <UseCase rule id="diagnostics" labelledBy="h-diagnostics">
        <p className="kicker rv">Diagnostic centers</p>
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-diagnostics">
            Care in the work behind each result.
          </h2>
          <p className="lede">
            A lab colleague labels a specimen. A result is entered, then verified and finalized. The test records the people behind those
            checks.
          </p>
        </div>
        <figure className="uc-fig rv">
          <div className="photo r-16x9">
            <img
              src="/site/assets/images/laboratory-result-review-wide-v2.jpg"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              alt="AI illustration: Laboratory colleagues review a result in a bright laboratory, shown from the doorway with the room and equipment in view."
            />
            <span className="photo-label">AI ILLUSTRATION</span>
          </div>
        </figure>
        <div className="uc-body rv" id="lab-work">
          <div>
            <p className="uc-large">
              Print specimen barcode labels, enter results on templates, and record who verified and finalized each test.
            </p>
            <p className="note">Laboratory is an add-on module.</p>
          </div>
          <div className="uc-limit">
            <h3>Worth knowing</h3>
            <p>
              There are no automatic critical-value alerts, patient text or email notifications on result release, or quality-control
              charting.
            </p>
          </div>
        </div>
        <p className="uc-link rv">
          <TextLink href="/diagnostics">See MYCURE for diagnostic centers</TextLink>
        </p>
      </UseCase>

      <UseCase rule id="dental" labelledBy="h-dental">
        <p className="kicker rv">Dental clinics</p>
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-dental">
            Pick up where the last visit left off.
          </h2>
          <p className="lede">
            A patient returns for a dental visit. The dentist reviews the chart and records today’s findings. Reception handles the next
            appointment and payment.
          </p>
        </div>
        <figure className="uc-fig rv">
          <div className="photo r-16x9">
            <img
              src="/site/assets/images/dental-record-review-wide-v2.jpg"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              alt="AI illustration: A dentist and dental assistant review a record at a consultation desk, with the unused dental chair and full room in view."
            />
            <span className="photo-label">AI ILLUSTRATION</span>
          </div>
        </figure>
        <div className="uc-body rv">
          <div>
            <p className="uc-large">Use dental charts alongside patient records shared across your clinic network.</p>
            <p className="note">Dental and Booking are add-on modules.</p>
          </div>
          <div className="uc-limit">
            <h3>Worth knowing</h3>
            <p>The patient record is shared across branches. Encounter charts are not.</p>
          </div>
        </div>
        <p className="uc-link rv">
          <TextLink href="/dental">See MYCURE for dental clinics</TextLink>
        </p>
      </UseCase>

      <UseCase rule id="skin" labelledBy="h-skin">
        <p className="kicker rv">Skin and aesthetic clinics</p>
        <div className="uc-head rv">
          <h2 className="display d-l" id="h-skin">
            From signed consent to the counter.
          </h2>
          <p className="lede">
            Before a procedure, a patient completes a consent form. After the visit, a colleague handles a skincare purchase. Both moments
            are part of running your clinic.
          </p>
        </div>
        <figure className="uc-fig rv">
          <div className="photo r-16x9">
            <img
              src="/site/assets/images/skin-clinic-consent-v2.jpg"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              alt="AI illustration: A skin-clinic colleague explains consent while a patient uses a stylus on an unbranded tablet."
            />
            <span className="photo-label">AI ILLUSTRATION</span>
          </div>
        </figure>
        <div className="uc-body rv">
          <div>
            <p className="uc-large">Record signed consent, process retail sales and manage product stock in MYCURE.</p>
            <p className="note">POS and Inventory are add-on modules.</p>
          </div>
          <div className="uc-limit">
            <h3>Worth knowing</h3>
            <p>Dedicated before-and-after photo galleries, injection mapping and treatment-session package tracking are not included.</p>
          </div>
        </div>
        <p className="uc-link rv">
          <TextLink href="/skin">See MYCURE for skin and aesthetic clinics</TextLink>
        </p>
      </UseCase>

      <Modules id="modules" labelledBy="h-modules">
        <h2 className="display d-l rv" id="h-modules">
          The modules your clinics run on, in one system.
        </h2>
        <p className="lede rv">
          Each team works in its own module, from registration to the lab and the counter, with patient records shared across your branches.
        </p>
        <div className="mods-group">
          <h3 className="mods-group-title rv" id="h-mods-core">
            Core modules
          </h3>
          <ul className="mods-names rv" aria-labelledby="h-mods-core">
            <li>Registration</li>
            <li>Patient records</li>
            <li>Billing and cashier</li>
            <li>Queueing</li>
          </ul>
        </div>
        <div className="mods-group">
          <h3 className="mods-group-title rv" id="h-mods-addon">
            Add-on modules
          </h3>
          <ul className="mods-names rv" aria-labelledby="h-mods-addon">
            <li>Booking</li>
            <li>Online booking</li>
            <li>Laboratory</li>
            <li>Physical exams (APE/PEME)</li>
            <li>Pharmacy</li>
            <li>Inventory</li>
            <li>POS</li>
            <li>Dental</li>
            <li>Analytics</li>
            <li>HR and attendance</li>
            <li>Team chat</li>
          </ul>
        </div>
        <div className="mods-api rv">
          <h3>Developer access</h3>
          <p>Connect other systems through API keys and webhooks, managed in a developer portal.</p>
        </div>
        <p className="note rv">
          Not every module is listed here. Book a demo to discuss the modules your team needs.{" "}
          <TextLink href="/modules">See all modules</TextLink>
        </p>
      </Modules>

      <Proof rule id="proof" labelledBy="h-proof">
        <p className="note proof-label rv" id="h-proof">
          Prototype placeholders. Product views, customer permissions and usage figures await confirmation.
        </p>
        <div className="proof-strip rv">
          <figure className="proof-tile">
            <Placeholder>PRODUCT VIEW PLACEHOLDER</Placeholder>
            <figcaption>A patient record shared across branches.</figcaption>
          </figure>
          <figure className="proof-tile">
            <Placeholder>PRODUCT VIEW PLACEHOLDER</Placeholder>
            <figcaption>The journey through the exam stations.</figcaption>
          </figure>
          <figure className="proof-tile">
            <Placeholder>PRODUCT VIEW PLACEHOLDER</Placeholder>
            <figcaption>A statement showing one payer's share.</figcaption>
          </figure>
          <div className="logos" role="list" aria-label="Customer logo placeholders">
            <div className="logo" role="listitem">
              Customer logo
              <br />
              placeholder
            </div>
            <div className="logo" role="listitem">
              Customer logo
              <br />
              placeholder
            </div>
            <div className="logo" role="listitem">
              Customer logo
              <br />
              placeholder
            </div>
            <div className="logo" role="listitem">
              Customer logo
              <br />
              placeholder
            </div>
            <div className="logo" role="listitem">
              Customer logo
              <br />
              placeholder
            </div>
          </div>
        </div>
      </Proof>

      <Start light id="start" labelledBy="h-start">
        <h2 className="display d-l rv" id="h-start">
          Let's start with how your team works.
        </h2>
        <p className="lede rv">
          Whether you run one site, two or a wider network, tell us about the people involved and the work you want to bring together.
        </p>
        <ol className="steps rv">
          <li>
            <span className="n" aria-hidden="true">
              1
            </span>
            <p>Book a demo.</p>
          </li>
          <li>
            <span className="n" aria-hidden="true">
              2
            </span>
            <p>Bring the workflows and questions that matter to your team.</p>
          </li>
          <li>
            <span className="n" aria-hidden="true">
              3
            </span>
            <p>Explore how MYCURE fits your team's workflows.</p>
          </li>
        </ol>
        <p className="note rv">Patient, service and product lists can be imported by CSV.</p>
        <p className="note rv">Pricing is per site and per module. Book a demo to discuss the modules and workflows your team needs.</p>
        <p className="note rv">
          Maestro is optional and priced separately. Head office sees every branch without it. Analytics is an add-on module.
        </p>
      </Start>

      <Closing
        id="close"
        labelledBy="h-close"
        after={
          <>
            <figure className="photo r-21x9 rv bleed">
              <img
                src="/site/assets/images/healthcare-branch-dusk.jpg"
                width={1914}
                height={822}
                loading="lazy"
                decoding="async"
                alt="AI illustration: Two colleagues finish a conversation outside a warmly lit outpatient clinic at early dusk."
              />
              <figcaption className="photo-label">AI ILLUSTRATION</figcaption>
            </figure>
          </>
        }
      >
        <h2 className="display d-xl rv" id="h-close">
          See how MYCURE fits your team.
        </h2>
        <p className="lede rv">Tell us what a good day looks like for your team, and we'll talk it through together.</p>
        <div className="rv">
          <DemoCta />
        </div>
      </Closing>
    </LandingLayout>
  )
}
