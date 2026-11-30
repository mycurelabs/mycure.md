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

export const metadata = pageMetadata("/modules/pharmacy")

export default function Page() {
  return (
    <InnerLayout route="/modules/pharmacy">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Pharmacy"],
          ]}
        />
        <p className="kicker">Pharmacy</p>
        <h1 className="display page-title pair" id="h-page">
          <span>The pharmacy logs,</span> <span>in one place.</span>
        </h1>
        <p className="definition">
          Pharmacy in MYCURE keeps a clinic's prescription book, substitute dispensing log and dangerous drug log, with senior citizen and
          PWD logsheets for medicines.
        </p>
        <div className="prose">
          <p>
            A clinic pharmacy keeps more than its shelves in order. The pharmacist answers for the prescription book, the substitute
            dispensing log and the dangerous drug log. In MYCURE, each log is a list staff can monitor.
          </p>
        </div>
        <p className="note">Pharmacy is for clinics that run their own pharmacy or medicine counter.</p>
        <p className="note">Pharmacy, POS and Inventory are add-on modules.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-logs">
        <h2 className="display d-m" id="h-logs">
          The prescription book and drug logs.
        </h2>
        <div className="prose">
          <p>
            At the end of the day, the pharmacist reviews the logs. With the Pharmacy module, the clinic keeps its prescription book,
            substitute dispensing log and dangerous drug log, each as a list staff can monitor.
          </p>
        </div>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the pharmacy logs will go here.
          </Placeholder>
          <figcaption>
            With the Pharmacy module, the clinic keeps its prescription book, substitute dispensing log and dangerous drug log, each as a
            list staff can monitor.
          </figcaption>
        </figure>
      </Block>

      <Block light labelledBy="h-logsheets">
        <h2 className="display d-m" id="h-logsheets">
          Senior citizen and PWD logsheets.
        </h2>
        <div className="prose">
          <p>
            A senior citizen buys a maintenance medicine with a senior citizen discount. In MYCURE, the senior citizen and PWD logsheets
            list each finalized medicine item that carries a senior citizen or PWD discount code.
          </p>
        </div>
        <WorthKnowing title="Worth knowing">
          <p>The logsheets list medicines only.</p>
        </WorthKnowing>
      </Block>

      <Block labelledBy="h-billing">
        <h2 className="display d-m" id="h-billing">
          Bill prescribed medicines from the prescription.
        </h2>
        <div className="prose">
          <p>
            A patient's doctor has prescribed three medicines. At the cashier or the counter, a colleague opens the patient's saved
            prescriptions and adds the prescribed items to the bill. A finalized sale deducts stock, and the prescription book shows the
            quantity bought.
          </p>
        </div>
        <p className="note">
          POS transactions need the POS module. Stock levels need <TextLink href="/modules/inventory">Inventory</TextLink>.
        </p>
        <WorthKnowing title="Worth knowing">
          <ul>
            <li>Prescribed items must be linked to products. Items that are not linked are skipped, and substitutes are flagged.</li>
            <li>There is no separate dispensing queue.</li>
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
            <li>Pharmacy is part of MYCURE's clinic management software, not a separate pharmacy system.</li>
            <li>There is no separate dispensing queue.</li>
            <li>Prescribed items must be linked to products.</li>
            <li>Stock is not picked by earliest expiry.</li>
            <li>The logsheets list medicines only.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Keep a prescription book, substitute dispensing log and dangerous drug log (Pharmacy)",
            "List finalized medicine items with senior citizen or PWD discount codes (Pharmacy)",
            "Bill prescribed medicines from the prescription",
          ]}
          doesNot={[
            "Run a separate dispensing queue",
            "Add prescribed items that are not linked to products",
            "Pick stock by earliest expiry",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Which pharmacy logs does MYCURE keep?">
            <p>
              With Pharmacy, the clinic keeps its prescription book, substitute dispensing log and dangerous drug log, each as a list staff
              can monitor, plus senior citizen and PWD logsheets for medicines.
            </p>
          </FaqItem>
          <FaqItem q="Can we bill medicines from a prescription?">
            <p>
              Yes. Staff can bill prescribed medicines from the prescription: they open the patient's saved prescriptions and add the
              prescribed items. Prescribed items must be linked to products.
            </p>
          </FaqItem>
          <FaqItem q="Is there a dispensing queue?">
            <p>No.</p>
          </FaqItem>
          <FaqItem q="Is Pharmacy separate from MYCURE?">
            <p>No. It is part of MYCURE's clinic management software.</p>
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
