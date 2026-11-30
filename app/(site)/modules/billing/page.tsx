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

export const metadata = pageMetadata("/modules/billing")

export default function Page() {
  return (
    <InnerLayout route="/modules/billing">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Billing and cashier"],
          ]}
        />
        <p className="kicker">Billing and cashier</p>
        <h1 className="display page-title pair" id="h-page">
          <span>One visit, billed</span> <span>to each payer.</span>
        </h1>
        <p className="definition">
          Billing and cashier is the module in MYCURE's clinic management software where your cashiers bill each visit and split it between
          payers, with doctor fee rules and the billing reports.
        </p>
        <div className="prose">
          <p>
            It is mid-morning at the branch, and a line forms at the cashier. One patient pays with a gift certificate, another shows a
            senior citizen ID, and a third has part of the visit covered by an HMO.
          </p>
        </div>
        <p className="limit-line">Billing and cashier is for clinics that bill patients, HMOs and companies for the same visits.</p>
        <p className="note">Billing and cashier is a Core module, part of each site's price.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-cashier">
        <h2 className="display d-m" id="h-cashier">
          The cashier's day.
        </h2>
        <div className="prose">
          <p>Patients finish their consults one after another, and each one stops at the cashier before going home.</p>
        </div>
        <Points>
          <Point term="Cashier view">
            The Cashier view lists today's transactions, showing those not yet finalized by default. Open one to take payment and finalize
            it.
          </Point>
          <Point term="Quotations">
            Create a quotation and print it. Convert it to an invoice for a named customer, and it moves to the Cashier view for checkout,
            without opening a visit.
          </Point>
          <Point term="Promos and gift certificates">
            Run promos, and sell credit or discount gift certificates. Patients can carry a credit balance.
          </Point>
          <Point term="Discount types">Set up discount types, each with a name, a code and the services or products it applies to.</Point>
          <Point term="SC/PWD">Use senior citizen and PWD discount codes at the cashier.</Point>
          <Point term="Patient accounts">
            See each patient's billing account, with total balance and credit balance. Import accounts by CSV.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>There is no online payment through a payment provider.</p>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules">See all modules</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-payers">
        <h2 className="display d-m" id="h-payers">
          One visit, several payers.
        </h2>
        <div className="prose">
          <p>A patient's visit is covered partly by her HMO, partly by her employer, and she pays the rest herself.</p>
        </div>
        <Points>
          <Point term="Shares">One visit's items can be covered by a company, an HMO and the patient at once.</Point>
          <Point term="Statements">Prepare a statement of account for each payer, with only that payer's share.</Point>
          <Point term="HMO directory">Pick each HMO from a directory, then set what it covers, one service at a time.</Point>
          <Point term="Company contracts">Set a service's coverage per company or HMO contract, as an amount or a percentage.</Point>
          <Point term="HMO billing report">Report the HMO-covered items for a period, and export the report.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of a statement of account will go here.
          </Placeholder>
          <figcaption>Prepare a statement of account for each payer, with only that payer's share.</figcaption>
        </figure>
        <WorthKnowing title="Worth knowing">
          <p>Coverage is set by staff. There is no HMO system integration. Letters of authorization stay on your existing process.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-fees">
        <h2 className="display d-m" id="h-fees">
          Doctor fees, set by rule.
        </h2>
        <div className="prose">
          <p>At the end of the month, the clinic settles each doctor's professional fees for the services they gave.</p>
        </div>
        <Points>
          <Point term="Fee rules">Set commission rules per service and per doctor.</Point>
          <Point term="Doctor Billings">Review each doctor's billings in the Doctor Billings report.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Commissions are set for doctors only, not for other staff.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-reports">
        <h2 className="display d-m" id="h-reports">
          What was billed, and what came in.
        </h2>
        <div className="prose">
          <p>Before closing the month, the owner checks what was billed, what was collected and what is still unpaid.</p>
        </div>
        <Points>
          <Point term="Billing dashboard">
            For a date range, see total sales, payment status, revenue, services against products, payment methods, discounts, insurance
            coverage and top items. Export it as CSV, JSON or Excel.
          </Point>
          <Point term="Sales and invoices">
            Total Sales lists each payment on the day it was collected. The Invoices report lists each finalized invoice on the day it was
            finalized.
          </Point>
          <Point term="Daily Census">
            List each finalized item in a period, with the patient, doctor, diagnosis, HMO or company cover and how it was paid, and export
            it.
          </Point>
          <Point term="Gross profit">See gross profit on products sold, with unit cost, unit price, discount and net sales.</Point>
          <Point term="Adjustments">See finalized items later voided, returned or revised, each linked to its transaction.</Point>
          <Point term="Expenses">Record each expense with its date, category, amount and reason, and filter by category and date.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>MYCURE does not produce BIR reports.</p>
        </WorthKnowing>
      </Block>

      <Block label="POS">
        <p className="note">
          Selling products at the counter is covered on its own page: <TextLink href="/modules/pos">POS</TextLink>. POS is an add-on module.
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>MYCURE does not produce BIR reports.</li>
            <li>There is no online payment through a payment provider.</li>
            <li>
              Coverage is set by staff. There is no HMO system integration, and letters of authorization stay on your existing process.
            </li>
            <li>Commissions are set for doctors only, not for other staff.</li>
            <li>Billing and cashier is part of MYCURE's clinic management software, not a separate accounting system.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Split one visit between an HMO, a company and the patient, with a statement for each payer",
            "Set coverage per service for each HMO and company contract",
            "Report HMO-covered items for a period, with export",
            "Set doctor commission rules and review doctor billings",
            "Run promos, gift certificates and patient credit balances",
            "Turn a quotation into an invoice for checkout",
            "Show a billing dashboard for a date range, with export",
          ]}
          doesNot={[
            "Produce BIR reports",
            "Take online payments through a payment provider",
            "Connect to HMO systems",
            "Run letters of authorization (LOA)",
            "Set commissions for staff other than doctors",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can one visit be billed to an HMO, a company and the patient?">
            <p>
              Yes. A single visit's items can be split between an HMO, a company and the patient, and you prepare a statement of account for
              each, showing only that payer's share.
            </p>
          </FaqItem>
          <FaqItem q="Does MYCURE produce BIR reports?">
            <p>No. MYCURE does not produce BIR reports.</p>
          </FaqItem>
          <FaqItem q="Can we set professional fee rules for our doctors?">
            <p>Yes. Set commission rules per service and per doctor, and review each doctor's billings in the Doctor Billings report.</p>
          </FaqItem>
          <FaqItem q="Can a quotation become an invoice?">
            <p>
              Yes. Create and print a quotation, then convert it to an invoice for a named customer. It moves to the Cashier view for
              checkout.
            </p>
          </FaqItem>
          <FaqItem q="Does billing need internet?">
            <p>
              Sites without Maestro need an internet connection. Ask in the demo about billing on Maestro. With{" "}
              <TextLink href="/maestro">Maestro</TextLink>, the team can keep registering patients and updating records on the site's local
              network if its internet drops. Maestro is optional and priced separately. This answer describes registration and patient
              records. Ask in the demo about other modules on Maestro.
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
