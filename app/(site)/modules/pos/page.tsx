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

export const metadata = pageMetadata("/modules/pos")

export default function Page() {
  return (
    <InnerLayout route="/modules/pos">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "POS"],
          ]}
        />
        <p className="kicker">POS</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Sell products and</span> <span>services together.</span>
        </h1>
        <p className="definition">
          POS in MYCURE is the clinic's sales counter: colleagues sell products and services from one catalog, take payment and print each
          transaction when it is finalized.
        </p>
        <div className="prose">
          <p>
            After a consult, a patient stops at the counter to pay for a service and buy a skincare product. In MYCURE, the colleague at the
            counter adds both to one transaction and takes payment. A finalized sale deducts stock.
          </p>
        </div>
        <p className="limit-line">POS is for clinics that sell products, such as skincare or medicines, alongside their services.</p>
        <p className="note">POS and Inventory are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-counter">
        <h2 className="display d-m" id="h-counter">
          One catalog for products and services.
        </h2>
        <div className="prose">
          <p>
            Some patients come for a service. Others come in only to buy a product. In MYCURE, the colleague at the counter starts a new
            transaction, picks the stock room to sell from, and chooses the customer or adds a new one.
          </p>
        </div>
        <Points>
          <Point term="Catalog">Sell products and services from one catalog.</Point>
          <Point term="Customers">Choose the customer or add a new one. Each customer is a patient record.</Point>
          <Point term="Stock room">Pick the stock room each sale comes from.</Point>
          <Point term="Your transactions">The POS list opens on each cashier's own transactions.</Point>
          <Point term="Barcode labels">Print barcode labels for retail products.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of a POS transaction with items from the catalog will go here.
          </Placeholder>
          <figcaption>Sell products and services from one catalog.</figcaption>
        </figure>
        <WorthKnowing title="Worth knowing">
          <p>The POS does not scan barcodes. Colleagues pick each item from the catalog.</p>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules">See all modules</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-payment">
        <h2 className="display d-m" id="h-payment">
          Payment, discounts and gift certificates.
        </h2>
        <div className="prose">
          <p>
            One patient pays by card. Another uses a gift certificate on one item. In MYCURE, the cashier takes payment with the methods
            your clinic sets up, or from the customer's credit balance. The transaction prints when it is finalized.
          </p>
        </div>
        <Points>
          <Point term="Payment methods">
            Cash, card, bank, check or another method your clinic sets up, or the customer's credit balance.
          </Point>
          <Point term="Discounts and gift certificates">Apply a discount or a gift certificate to each item.</Point>
          <Point term="Printing">Each transaction prints when it is finalized.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>There are no shifts, cash counts, or X and Z readings.</li>
            <li>The POS does not produce BIR reports.</li>
            <li>There are no memberships or loyalty points.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-voids">
        <h2 className="display d-m" id="h-voids">
          When a sale is voided or returned.
        </h2>
        <div className="prose">
          <p>
            A patient brings a product back. A colleague enters a sale by mistake. In MYCURE, the cashier voids or returns the item and
            records a reason, and a voided or returned product goes back into stock.
          </p>
        </div>
        <Points>
          <Point term="Reasons">Each void or return carries a reason.</Point>
          <Point term="Reports">Voided and returned items each have their own report.</Point>
          <Point term="Stock">A finalized sale deducts stock.</Point>
        </Points>
        <p className="note">Stock rooms are set up in Inventory.</p>
        <p className="uc-link">
          <TextLink href="/modules/inventory">See how Inventory works</TextLink>
        </p>
      </Block>

      <Block light label="Pharmacy">
        <p className="note">
          Billing prescribed medicines from the prescription? <TextLink href="/modules/pharmacy">See Pharmacy</TextLink>
        </p>
      </Block>

      <Block labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>MYCURE prints barcode labels for retail products, but the POS does not scan them.</li>
            <li>There are no shifts, cash counts, or X and Z readings, and the POS does not produce BIR reports.</li>
            <li>There are no memberships or loyalty points.</li>
            <li>POS is part of MYCURE's clinic management software, not a separate retail system.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block rule label="What MYCURE does and does not do">
        <Scope
          does={[
            "Sell products and services from one catalog (POS)",
            "Take payment by your clinic's payment methods, or from a credit balance (POS)",
            "Apply discounts and gift certificates per item (POS)",
            "Void or return items with a reason, and add the stock back (POS)",
            "Print barcode labels for retail products (POS)",
          ]}
          doesNot={[
            "Scan barcodes at the counter",
            "Run shifts, cash counts, or X and Z readings",
            "Produce BIR reports",
            "Run memberships or loyalty points",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can the POS sell services as well as products?">
            <p>Yes, in the POS module. Products and services are sold from one catalog.</p>
          </FaqItem>
          <FaqItem q="Does the POS scan barcodes?">
            <p>
              No. MYCURE prints barcode labels for retail products, but the POS does not scan them. Colleagues pick each item from the
              catalog.
            </p>
          </FaqItem>
          <FaqItem q="Does the POS handle shifts, X and Z readings or BIR reports?">
            <p>No. There are no shifts, cash counts, or X and Z readings, and the POS does not produce BIR reports.</p>
          </FaqItem>
          <FaqItem q="What happens to stock when an item is voided or returned?">
            <p>A voided or returned product goes back into stock, and the cashier records a reason.</p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-19">19 November 2026</Reviewed>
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
