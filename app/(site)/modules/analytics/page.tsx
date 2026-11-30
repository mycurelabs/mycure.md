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

export const metadata = pageMetadata("/modules/analytics")

export default function Page() {
  return (
    <InnerLayout route="/modules/analytics">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Analytics"],
          ]}
        />
        <p className="kicker">Analytics</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Service activity,</span> <span>branch by branch.</span>
        </h1>
        <p className="definition">
          Analytics compares service activity across your branches, by time period, by branch and month, and year on year, in MYCURE's
          clinic management software.
        </p>
        <div className="prose">
          <p>
            The month has closed. Before the planning meeting, you want to know which branches had more service activity than in the same
            month last year, and which had less.
          </p>
        </div>
        <p className="limit-line">Analytics is for clinic networks that run more than one branch.</p>
        <p className="note">Analytics, Laboratory, Imaging and Inventory are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-compare">
        <h2 className="display d-m" id="h-compare">
          How each branch's services compare.
        </h2>
        <div className="prose">
          <p>
            Head office wants to see which branches are growing and which are slowing. With Analytics, admins open the services dashboard to
            compare branches.
          </p>
        </div>
        <Points>
          <Point term="Services dashboard">Open one services dashboard for your branches.</Point>
          <Point term="By time period">Compare service activity across branches by time period.</Point>
          <Point term="By branch and month">See each branch's service activity month by month.</Point>
          <Point term="Year on year">Compare service activity year on year.</Point>
          <Point term="Service data">Open the Service Data view of your services.</Point>
          <Point term="CSV export">Export the By Time Period view as CSV.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the services view by clinic and month will go here.
          </Placeholder>
          <figcaption>See each branch's service activity month by month.</figcaption>
        </figure>
        <WorthKnowing title="Worth knowing">
          <p>Analytics compares branches, not companies. It covers service activity, not every part of your operations.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-today">
        <h2 className="display d-m" id="h-today">
          Today's figures, and a date range.
        </h2>
        <div className="prose">
          <p>
            Before the morning huddle, an admin checks how today is going against yesterday. In MYCURE, admins open the Today dashboard for
            EMR, Billing, Diagnostics or Inventory, or pick a date range under History.
          </p>
        </div>
        <Points>
          <Point term="Today, patients">
            New patients, visits, the top ICD-10 code, patients in the clinic now and chronic conditions.
          </Point>
          <Point term="Today, billing">Net and gross billed, discounts, HMO cover, payments collected and unpaid amounts.</Point>
          <Point term="Today, diagnostics and stock">Lab and imaging orders, and stock movements.</Point>
          <Point term="Against yesterday">Today's figures carry a badge against yesterday.</Point>
          <Point term="History, patients">
            Records and visits by type, top diagnoses and illnesses, chronic conditions, and patients by sex and age.
          </Point>
          <Point term="History, billing">Invoices by status, revenue, and top services and products.</Point>
          <Point term="History, diagnostics and stock">Lab and imaging orders compared, the most-ordered tests, and stock movement.</Point>
        </Points>
        <p className="note">
          The Today and History dashboards are for admins and do not need Analytics. The services views above need Analytics.
        </p>
        <WorthKnowing title="Worth knowing">
          <p>The History dashboards do not export.</p>
        </WorthKnowing>
        <p className="uc-link">
          For the Billing dashboard, see <TextLink href="/modules/billing">Billing and cashier</TextLink>
        </p>
      </Block>

      <Block label="Multi-branch clinic networks">
        <p className="note">
          How head office works across a whole clinic network is covered on its own page:{" "}
          <TextLink href="/clinics">Multi-branch clinic networks</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>Analytics compares branches, not companies. There are no per-company views.</li>
            <li>The services views cover service activity, not every part of your operations.</li>
            <li>The Today and History dashboards are for admins only. The History dashboards do not export.</li>
            <li>Analytics is part of MYCURE's clinic management software, not a separate reporting tool.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Compare service activity across branches by time period, by branch and month, and year on year (Analytics)",
            "Open a services dashboard and a Service Data view (Analytics)",
            "Export the By Time Period view as CSV (Analytics)",
            "Show admins today's EMR, Billing, Diagnostics and Inventory figures against yesterday, without Analytics",
            "Show admins the same four areas over a date range, without Analytics",
          ]}
          doesNot={[
            "Compare companies or show per-company views",
            "Export the History dashboards",
            "Show the Today and History dashboards to staff who are not admins",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can head office compare our branches?">
            <p>
              Yes, in the Analytics module. Compare service activity across branches by time period, by branch and month, and year on year.
            </p>
          </FaqItem>
          <FaqItem q="Can Analytics show figures for each client company?">
            <p>No. Analytics compares branches, not companies. There are no per-company views.</p>
          </FaqItem>
          <FaqItem q="Which dashboards work without Analytics?">
            <p>
              Admins see the Today and History dashboards for EMR, Billing, Diagnostics and Inventory without Analytics. The services views,
              which compare branches, need Analytics.
            </p>
          </FaqItem>
          <FaqItem q="Can we export the numbers?">
            <p>Yes for the services By Time Period view, as CSV, with Analytics. The History dashboards do not export.</p>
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
