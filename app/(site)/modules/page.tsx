import { Block, Crumbs, DemoCta, Faq, FaqItem, InnerLayout, Reviewed, SubHero, TextLink, WorthKnowing } from "@/components/site/blocks"
import { pageMetadata } from "@/components/site/pages"

export const metadata = pageMetadata("/modules")

export default function Page() {
  return (
    <InnerLayout route="/modules">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            [null, "Modules"],
          ]}
        />
        <p className="kicker">Modules</p>
        <h1 className="display page-title pair" id="h-page">
          <span>The modules your</span> <span>clinics run on.</span>
        </h1>
        <p className="definition">
          MYCURE is clinic management software made of modules for each team, from registration and records to billing, the lab and the
          counter, with patient records shared across your branches.
        </p>
        <div className="prose">
          <p>The Core modules are part of each site's price. Add-on modules are priced per module.</p>
        </div>
        <DemoCta />
      </SubHero>

      <Block variant="modules" label="Modules">
        <div className="mods-group" id="core">
          <h2 className="mods-group-title rv">Core modules</h2>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h3>Registration</h3>
              <p>
                Patients can check themselves in at a kiosk. For a visit with several stops, one check-in sets the route through the
                stations. <TextLink href="/modules/registration">Registration</TextLink>
              </p>
            </li>
            <li className="mod mod-link rv">
              <h3>Patient records</h3>
              <p>
                SOAP, Classic and Pedia views; each patient's record shared across branches.{" "}
                <TextLink href="/modules/patient-records">Patient records</TextLink>
              </p>
              <p className="mods-inc">Includes: Edit form and certificate templates; patients sign consent by e-signature.</p>
            </li>
            <li className="mod mod-link rv">
              <h3>Pediatrics</h3>
              <p>
                Write the child's consult in the Pedia view, with a growth chart. <TextLink href="/modules/pediatrics">Pediatrics</TextLink>
              </p>
            </li>
            <li className="mod mod-link rv">
              <h3>Billing and cashier</h3>
              <p>
                Promos, credits, gift certificates and SC/PWD discount codes at the cashier.{" "}
                <TextLink href="/modules/billing">Billing and cashier</TextLink>
              </p>
              <p className="mods-inc">Includes: Split one visit's charges, with a statement for each payer's share.</p>
              <p className="mods-inc">Includes: Set commission rules per service and per doctor, and review doctor billings.</p>
            </li>
            <li className="mod mod-link rv">
              <h3>Queueing</h3>
              <p>
                A queue and TV display for each station, with wait and service times. Some stations, such as the lab, run in their own
                module. <TextLink href="/modules/patient-flow">Patient Flow</TextLink>
              </p>
            </li>
          </ul>
        </div>
        <div className="mods-group" id="add-on">
          <h2 className="mods-group-title rv">Add-on modules</h2>
          <h3 className="mods-sub rv">Patient Flow</h3>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h4>Booking</h4>
              <p>
                Staff check booked patients into the same queue as walk-ins. <TextLink href="/modules/patient-flow">Patient Flow</TextLink>
              </p>
              <p className="mods-inc">Includes: Book a patient into another branch, which sees the incoming referral.</p>
            </li>
            <li className="mod mod-link rv">
              <h4>Online booking</h4>
              <p>
                Patients book online from public clinic and doctor profiles. <TextLink href="/modules/patient-flow">Patient Flow</TextLink>
              </p>
            </li>
          </ul>
          <h3 className="mods-sub rv">Diagnostics</h3>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h4>Laboratory</h4>
              <p>
                Specimen barcode labels, result templates, and verified, finalized results.{" "}
                <TextLink href="/modules/laboratory">Laboratory</TextLink>
              </p>
              <p className="mods-inc">Includes: Track tests sent to reference labs, and set up lab test packages.</p>
            </li>
            <li className="mod mod-link rv">
              <h4>Imaging</h4>
              <p>
                Imaging is the module in MYCURE's clinic management software that works as your radiology information system (RIS) on the
                order and report side: imaging tests and packages, the imaging queue, worklists, report templates and printed results.{" "}
                <TextLink href="/modules/imaging">Imaging</TextLink>
              </p>
            </li>
          </ul>
          <h3 className="mods-sub rv">Exams</h3>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h4>Physical exams (APE/PEME)</h4>
              <p>
                Track each company's exam group from check-in to two-step report sign-off.{" "}
                <TextLink href="/modules/physical-exams">Physical exams</TextLink>
              </p>
            </li>
          </ul>
          <h3 className="mods-sub rv">Pharmacy and stock</h3>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h4>Pharmacy</h4>
              <p>
                Keep the prescription book, substitute dispensing log and dangerous drug log as monitored lists.{" "}
                <TextLink href="/modules/pharmacy">Pharmacy</TextLink>
              </p>
            </li>
            <li className="mod mod-link rv">
              <h4>Inventory</h4>
              <p>
                Track stock and expiry, transfer between branches, and manage purchase orders.{" "}
                <TextLink href="/modules/inventory">Inventory</TextLink>
              </p>
            </li>
            <li className="mod mod-link rv">
              <h4>POS</h4>
              <p>
                Sell at the counter, and print barcode labels for retail products. <TextLink href="/modules/pos">POS</TextLink>
              </p>
            </li>
          </ul>
          <h3 className="mods-sub rv">Specialty</h3>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h4>Dental</h4>
              <p>
                Dental charting alongside the shared patient record. <TextLink href="/modules/dental">Dental</TextLink>
              </p>
            </li>
          </ul>
          <h3 className="mods-sub rv">Network and staff</h3>
          <ul className="mods">
            <li className="mod mod-link rv">
              <h4>Analytics</h4>
              <p>
                Compare service activity across branches by month and year. <TextLink href="/modules/analytics">Analytics</TextLink>
              </p>
            </li>
            <li className="mod mod-link rv">
              <h4>HR and attendance</h4>
              <p>
                Your clinic's doctors, nurses and staff clock in, with schedules and time records in one place.{" "}
                <TextLink href="/modules/hr-attendance">HR and attendance</TextLink>
              </p>
            </li>
            <li className="mod mod-link rv">
              <h4>Team chat</h4>
              <p>
                Message colleagues inside MYCURE. <TextLink href="/modules/team-chat">Team chat</TextLink>
              </p>
            </li>
          </ul>
        </div>
        <p className="note rv">Patient, service and product lists can be imported by CSV.</p>
        <WorthKnowing variant="mods-limits rv">
          <h2>Worth knowing</h2>
          <ul>
            <li>The patient record is shared across branches. Encounter charts are not.</li>
            <li>MYCURE does not send appointment reminders.</li>
            <li>MYCURE does not email or text lab results.</li>
            <li>Stock is not picked by earliest expiry.</li>
            <li>Analytics compare branches, not companies, and cover service activity only.</li>
            <li>Pharmacy covers the three logs named above, plus senior citizen and PWD logsheets for medicines.</li>
          </ul>
        </WorthKnowing>
        <div className="mods-api rv">
          <h2>Developer API</h2>
          <p>Connect other systems through API keys and webhooks, managed in a developer portal.</p>
        </div>
        <p className="mods-maestro rv">
          Maestro is not one of the modules. It is optional software for clinic-wide offline operations: registering patients and updating
          records on the site's local network when its internet drops. Maestro is priced separately. The desktop server, local power and the
          site's network must remain available. Server requirements and responsibilities are confirmed during scoping. Sites without Maestro
          need an internet connection. <TextLink href="/maestro">Maestro</TextLink>
        </p>
        <p className="note rv">Not every module is listed here. Book a demo to discuss the modules your team needs.</p>
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Which modules does MYCURE have?">
            <p>Not every module is listed above. Book a demo to discuss the modules your team needs.</p>
          </FaqItem>
          <FaqItem q="What is the difference between Core modules and Add-on modules?">
            <p>
              The Core modules are part of each site's price. Add-on modules are priced per module.{" "}
              <TextLink href="/pricing">Pricing</TextLink>
            </p>
          </FaqItem>
          <FaqItem q="Is Maestro a module?">
            <p>
              No. Maestro is optional software for registering patients and updating records on the site's local network when its internet
              drops. Maestro is priced separately. Sites without Maestro need an internet connection.{" "}
              <TextLink href="/maestro">Maestro</TextLink>
            </p>
          </FaqItem>
          <FaqItem q="Can other systems connect to MYCURE?">
            <p>Yes, through API keys and webhooks, managed in a developer portal.</p>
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
