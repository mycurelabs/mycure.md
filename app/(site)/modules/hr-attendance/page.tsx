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

export const metadata = pageMetadata("/modules/hr-attendance")

export default function Page() {
  return (
    <InnerLayout route="/modules/hr-attendance">
      <SubHero light labelledBy="h-page">
        <Crumbs
          items={[
            ["/", "Home"],
            ["/modules", "Modules"],
            [null, "HR and attendance"],
          ]}
        />
        <p className="kicker">HR and attendance</p>
        <h1 className="display page-title pair" id="h-page">
          <span>Who is on shift,</span> <span>and for how long.</span>
        </h1>
        <p className="definition">
          HR and attendance is the module in MYCURE's clinic management software for your own staff's time: a time clock, a staff board,
          attendance records, reports and schedules.
        </p>
        <div className="prose">
          <p>
            The morning shift starts at eight. Before the first patient is called, the branch manager wants to know which nurses and staff
            have arrived.
          </p>
        </div>
        <p className="limit-line">
          HR and attendance is for clinics that want their own doctors, nurses and staff to clock in through MYCURE.
        </p>
        <p className="limit-line">MYCURE does not compute pay.</p>
        <p className="note">HR and attendance is an add-on module.</p>
        <DemoCta />
      </SubHero>

      <Block labelledBy="h-clock">
        <h2 className="display d-m" id="h-clock">
          Clock in, take a break, change stations.
        </h2>
        <div className="prose">
          <p>A nurse clocks in at triage, takes a break at ten and spends the afternoon in the treatment room.</p>
        </div>
        <Points>
          <Point term="Time clock">Staff clock in and out with the time clock.</Point>
          <Point term="Stations">Clock in to a station or room, and move between stations without ending the shift.</Point>
          <Point term="Breaks">Take breaks during the shift. Break time is subtracted from hours.</Point>
          <Point term="Board">The board shows who is at which station and refreshes every 15 seconds.</Point>
          <Point term="Schedules">Set the expected start time of each shift, so late arrivals are counted.</Point>
        </Points>
        <figure className="uc-fig rv">
          <Placeholder ratio="16x9">
            <b>PRODUCT VIEW PLACEHOLDER</b>
            <br />A screenshot of the time clock will go here.
          </Placeholder>
          <figcaption>Staff clock in and out with the time clock.</figcaption>
        </figure>
      </Block>

      <Block light labelledBy="h-records">
        <h2 className="display d-m" id="h-records">
          A missed clock-out, corrected and approved.
        </h2>
        <div className="prose">
          <p>A staff member forgot to clock out on Friday and asks for the record to be fixed.</p>
        </div>
        <Points>
          <Point term="Attendance records">Each staff member's clock-ins, breaks and shifts are kept as attendance records.</Point>
          <Point term="Corrections">A closed record is not edited directly. The staff member requests a correction.</Point>
          <Point term="Approval">Someone other than the requester approves or rejects the correction.</Point>
          <Point term="History">The history of each correction is kept.</Point>
        </Points>
      </Block>

      <Block labelledBy="h-reports">
        <h2 className="display d-m" id="h-reports">
          Reports, and a timesheet for payroll.
        </h2>
        <div className="prose">
          <p>At the end of the month, the hours go to whoever pays salaries.</p>
        </div>
        <Points>
          <Point term="Reports">Admins see attendance KPIs, a staffing heatmap and anomalies.</Point>
          <Point term="Across branches">Switch the reports to the whole clinic chain to compare branches.</Point>
          <Point term="Timesheet">
            Export a timesheet for payroll as CSV. For each staff member it lists role, hours, break minutes, shifts, late arrivals, station
            transfers and top station.
          </Point>
          <Point term="Prints">Print shift sheets, or download a full export.</Point>
        </Points>
        <WorthKnowing title="Worth knowing">
          <p>
            MYCURE does not compute pay. The timesheet lists hours; salaries, payslips, deductions, government contributions and overtime
            pay are worked out outside MYCURE.
          </p>
        </WorthKnowing>
      </Block>

      <Block light labelledBy="h-limits">
        <h2 className="display d-m" id="h-limits">
          Worth knowing
        </h2>
        <WorthKnowing>
          <ul>
            <li>
              MYCURE does not compute pay: no salaries, payslips, deductions, government contributions or overtime pay. Admins export a
              timesheet for payroll and pay is worked out outside MYCURE.
            </li>
            <li>Commissions are set for doctors only, not for nurses or other staff.</li>
            <li>HR and attendance covers your clinic's own staff.</li>
          </ul>
        </WorthKnowing>
      </Block>

      <Block label="What MYCURE does and does not do">
        <Scope
          does={[
            "Clock staff in and out, with schedules (HR and attendance)",
            "Show a staff board and keep attendance records (HR and attendance)",
            "Show attendance reports (HR and attendance)",
            "Subtract breaks from hours and count late arrivals (HR and attendance)",
            "Send attendance corrections to a separate approver, with history (HR and attendance)",
            "Export a timesheet for payroll as CSV (HR and attendance)",
          ]}
          doesNot={[
            "Compute salaries, payslips, deductions, government contributions or overtime pay",
            "Set commissions for staff other than doctors",
          ]}
        />
      </Block>

      <Block light labelledBy="h-faq">
        <h2 className="display d-m" id="h-faq">
          Frequently asked questions
        </h2>
        <Faq>
          <FaqItem q="Does MYCURE do payroll?">
            <p>
              No. MYCURE does not compute salaries, payslips, deductions, government contributions or overtime pay. With HR and attendance,
              admins can export a timesheet for payroll that lists each staff member's hours, breaks, shifts and late arrivals.
            </p>
          </FaqItem>
          <FaqItem q="Can our staff clock in and out in MYCURE?">
            <p>
              Yes, in the HR and attendance module. Staff clock in and out with the time clock, and the module keeps attendance records,
              reports and schedules.
            </p>
          </FaqItem>
          <FaqItem q="Can head office compare attendance across branches?">
            <p>Yes, in the HR and attendance module. Admins can switch the HR reports to the whole clinic chain to compare branches.</p>
          </FaqItem>
          <FaqItem q="Can we set commissions for nurses and staff?">
            <p>No. Commissions are set for doctors only, not for nurses or other staff.</p>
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
