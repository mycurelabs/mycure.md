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

export const metadata = pageMetadata("/modules/team-chat")

export default function Page() {
  return (
    <InnerLayout route="/modules/team-chat">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "Team chat"],
          ]}
        />
        <p className="kicker">Team chat</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Ask a colleague,</span> <span>right in MYCURE.</span>
        </h1>
        <p className="definition">Team chat is the staff messaging in MYCURE's clinic management software.</p>
        <div className="prose">
          <p>
            The cashier has a question about a patient's bill, and the doctor is with another patient. Instead of a phone call or an outside
            chat app, the cashier sends a message inside MYCURE.
          </p>
        </div>
        <p className="limit-line">Team chat is for clinics whose staff need a quick word with each other during the day.</p>
        <p className="note">Team chat is an add-on module.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-conversations">
        <h2 className="display d-m" id="h-conversations">
          One colleague, a group, or an announcement.
        </h2>
        <div className="prose">
          <p>
            A branch manager needs a quick word with one nurse, a group for the front desk team and a way to tell staff about a schedule
            change. In MYCURE, each of these is a chat, and every member must belong to your clinic chain.
          </p>
        </div>
        <Points>
          <Point term="Staff messaging">Message colleagues inside MYCURE.</Point>
          <Point term="Direct and group">Message one colleague, or a group of colleagues.</Point>
          <Point term="Announcements">Post in a one-way announcement chat.</Point>
          <Point term="Across branches">Chat with colleagues across your clinic chain, and filter chats by branch.</Point>
          <Point term="Message tools">Edit or forward a message, pin it, and see who is typing. Unread counts show in the menu.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>Messages hold text, links, mentions and references. Files and images cannot be sent.</p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-mentions">
        <h2 className="display d-m" id="h-mentions">
          Point to the patient, the invoice or the record.
        </h2>
        <div className="prose">
          <p>
            A nurse asks the cashier about a patient's invoice. In MYCURE, she mentions the invoice in her message, and the cashier opens it
            from there.
          </p>
        </div>
        <Points>
          <Point term="Colleagues">Mention a colleague in a message.</Point>
          <Point term="Patients, invoices and records">Mention a patient, an invoice or a record in a message.</Point>
          <Point term="Access">MYCURE checks each reader's own access. An invoice opens read-only.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of a staff chat with an invoice mention will go here.
          </Placeholder>
          <figcaption>Mention a patient, an invoice or a record in a message.</figcaption>
        </figure>
      </Block>

      <Block labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>Team chat is for staff only. Patients cannot join a Team chat conversation.</li>
            <li>Messages hold text, links, mentions and references. Files and images cannot be sent.</li>
            <li>Team chat has no voice or video calls.</li>
            <li>Team chat does not show who has seen each message.</li>
            <li>Team chat is part of MYCURE's clinic management software, not a separate messaging app.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block light label="What MYCURE does and does not do">
        <Scope
          does={[
            "Let staff message colleagues inside MYCURE (Team chat)",
            "Run direct, group and one-way announcement chats across your clinic chain (Team chat)",
            "Let staff mention a colleague, a patient, an invoice or a record (Team chat)",
            "Show unread counts, and let staff edit, forward and pin messages (Team chat)",
          ]}
          doesNot={[
            "Let patients join a Team chat conversation",
            "Send files or images in a Team chat message",
            "Offer voice or video calls in Team chat",
            "Show who has seen each Team chat message",
          ]}
        />
      </Block>

      <Block labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Can patients message the clinic through Team chat?">
            <p>No. Team chat is for staff only. Every member must belong to your clinic chain.</p>
          </FaqItem>
          <FaqItem q="Can staff send files or photos in Team chat?">
            <p>No. Messages hold text, links, mentions and references. Files and images cannot be sent.</p>
          </FaqItem>
          <FaqItem q="Can staff message each other without a separate chat app?">
            <p>Yes, in the Team chat module. Staff message colleagues inside MYCURE.</p>
          </FaqItem>
          <FaqItem q="Can a message point to a patient or an invoice?">
            <p>
              Yes, in the Team chat module. Staff can mention a patient, an invoice or a record in a message, and MYCURE checks each
              reader's own access. An invoice opens read-only.
            </p>
          </FaqItem>
        </Faq>
        <Reviewed date="2026-11-21">21 November 2026</Reviewed>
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
