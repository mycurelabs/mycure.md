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

export const metadata = pageMetadata("/modules/inventory")

export default function Page() {
  return (
    <InnerLayout route="/modules/inventory">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Inventory"],
          ]}
        />
        <p className="kicker">Inventory</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Every stock room,</span> <span>every branch.</span>
        </h1>
        <p className="definition">
          Inventory in MYCURE tracks stock across your stock rooms and branches: transfers, purchase orders, adjustments, expiry status and
          movement reports for each product.
        </p>
        <div className="prose">
          <p>
            A branch runs short of a medicine that another branch has on the shelf. The pharmacist checks where the stock is. In MYCURE, a
            product's page lists its stock in every branch and stock room, and one branch can request stock from another.
          </p>
        </div>
        <p className="note">Inventory is for clinics that keep stock, whether medicines, supplies or retail products.</p>
        <p className="note">Inventory is an add-on module.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-where">
        <h2 className="display d-m" id="h-where">
          Stock in every branch and stock room.
        </h2>
        <div className="prose">
          <p>
            Head office wants to know how much of a product the network holds. In MYCURE, each product's page lists its stock in every
            branch and stock room.
          </p>
        </div>
        <Points>
          <Point term="Across branches">A product's page lists its stock in every branch and stock room.</Point>
          <Point term="Transfers">Request stock from another stock room or branch; the other side fulfills it.</Point>
          <Point term="Setup">Set up stock rooms, suppliers, adjustment reasons and product types.</Point>
          <Point term="Import">Import products and suppliers by CSV.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of a product's stock page will go here.
          </Placeholder>
          <figcaption>A product's page lists its stock in every branch and stock room.</figcaption>
        </figure>
      </Block>

      <Block light labelledBy="h-moves">
        <h2 className="display d-m" id="h-moves">
          When stock moves.
        </h2>
        <div className="prose">
          <p>
            Stock moves for many reasons. A purchase order goes out to a supplier. A box arrives damaged. A nurse takes supplies for the
            treatment room. In MYCURE, staff record purchase orders, adjustments with a reason, and stock issued to staff.
          </p>
        </div>
        <Points>
          <Point term="Purchase orders">Create and manage purchase orders.</Point>
          <Point term="Adjustments">Record each stock adjustment against a reason.</Point>
          <Point term="Issued to staff">Record stock issued from a stock room to a staff member.</Point>
          <Point term="Barcode labels">Print barcode labels for retail products.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>There is no stock-count screen.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-expiry">
        <h2 className="display d-m" id="h-expiry">
          What is expiring, and what is running low.
        </h2>
        <div className="prose">
          <p>
            Before ordering more, the colleague in charge of stock checks what is expiring and what is running low. In MYCURE, stock shows
            as available, expiring this month or expired, and a product at or below the level you set shows low stock.
          </p>
        </div>
        <Points>
          <Point term="Expiry">Stock shows as available, expiring this month or expired.</Point>
          <Point term="Low stock">Set a level for each product. At or below it, the product shows low stock.</Point>
          <Point term="Movement reports">
            Daily, weekly and monthly reports show each product's movement, from beginning to ending balance, and you can export them.
          </Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Low stock is a status. MYCURE does not send a notice or place an order automatically.</li>
            <li>Stock is not picked by earliest expiry. There is no FEFO picking.</li>
            <li>MYCURE does not track stock by lot or batch.</li>
          </ul>
        </WorthKnowing>
        <p className="uc-link">
          <TextLink href="/modules/pos">See how POS works</TextLink>
        </p>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>Stock is not picked by earliest expiry. There is no FEFO picking.</li>
            <li>MYCURE does not track stock by lot or batch.</li>
            <li>There is no stock-count screen.</li>
            <li>Low stock is a status. MYCURE does not send a notice or place an order automatically.</li>
            <li>Inventory is part of MYCURE's clinic management software, not a separate warehouse or pharmacy system.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Show a product's stock in every branch and stock room (Inventory)",
            "Transfer stock between branches and track expiry (Inventory)",
            "Create and manage purchase orders (Inventory)",
            "Record adjustments against a reason, and stock issued to staff (Inventory)",
            "Show low stock against the level you set (Inventory)",
            "Report daily, weekly and monthly stock movement, with export (Inventory)",
          ]}
          doesNot={[
            "Pick stock by earliest expiry",
            "Track stock by lot or batch",
            "Offer a stock-count screen",
            "Send low-stock notices or place orders automatically",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can our branches move stock to each other?">
            <p>
              Yes, in the Inventory module. A branch requests stock from another stock room or branch, and the other side fulfills the
              request.
            </p>
          </FaqItem>
          <FaqItem q="Does MYCURE send low-stock notices?">
            <p>
              No. A product at or below the level you set shows low stock. MYCURE does not send a notice or place an order automatically.
            </p>
          </FaqItem>
          <FaqItem q="Does MYCURE pick stock by earliest expiry (FEFO)?">
            <p>No. MYCURE does not pick stock by earliest expiry (FEFO).</p>
          </FaqItem>
          <FaqItem q="Can head office see stock in every branch?">
            <p>Yes, in the Inventory module. A product's page lists its stock in every branch and stock room.</p>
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
