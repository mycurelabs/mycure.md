"use client"
// Booking dialog on the doctor profile: Appointment › Your account › Visit details › Request sent
// (lfh-storybook Website › MYCURE directory and booking). Open proposal at its default: "Clinic log in" in the chooser.
// Static demo: nothing is sent; "Request appointment" shows the confirmation.
import { useEffect, useRef, useState } from "react"
import { days, times, type Doctor } from "./data"

type State = "appointment" | "time-chosen" | "sign-in" | "create-account" | "visit-details" | "sending" | "confirmation"
const STATES: State[] = ["appointment", "time-chosen", "sign-in", "create-account", "visit-details", "sending", "confirmation"]
const stepOf = (s: State) => (s === "appointment" || s === "time-chosen" ? 1 : s === "sign-in" || s === "create-account" ? 2 : 3)

export function Booking({ doctor }: { doctor: Doctor }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const [st, setSt] = useState<State>("appointment")
  const [account, setAccount] = useState<"sign-in" | "create-account">("sign-in")
  const [time, setTime] = useState<string | null>(null)
  const surname = doctor.name.split(" ").at(-1)
  const step = stepOf(st)
  const when = `Tue, Dec 1, ${time ?? times[0]}`

  const open = (s: State = "appointment") => {
    setSt(s)
    setTime(s === "appointment" ? null : times[0])
    dlg.current?.showModal()
  }
  // ?book=<state> opens the dialog at that step (review links and screenshots).
  useEffect(() => {
    const s = new URLSearchParams(location.search).get("book") as State | null
    if (!s || !STATES.includes(s)) return
    const f = requestAnimationFrame(() => open(s))
    return () => cancelAnimationFrame(f)
  }, [])
  useEffect(() => {
    if (st !== "sending") return
    const t = setTimeout(() => setSt("confirmation"), 900)
    return () => clearTimeout(t)
  }, [st])

  // 2.4.3: each step change moves focus to the new step's heading (not on first open, not within a step).
  const head = useRef<HTMLHeadingElement>(null)
  const phase = st === "confirmation" ? 4 : st === "sending" ? 3 : step
  const prev = useRef(phase)
  useEffect(() => {
    if (prev.current !== phase && dlg.current?.open) head.current?.focus()
    prev.current = phase
  }, [phase])

  const back = () => setSt(step === 3 ? account : "time-chosen")

  return (
    <>
      <button className="cta" type="button" onClick={() => open()}>Book appointment</button>
      <dialog ref={dlg} className="mb mb-dialog" aria-labelledby="mb-dt">
        <header className="mb-dhead">
          <h2 id="mb-dt" className="mb-h2">Book with Dr. {surname}</h2>
          <button className="mb-close" type="button" aria-label="Close" onClick={() => dlg.current?.close()}>×</button>
        </header>
        {st !== "confirmation" && (
          <ol className="mb-steps">
            {["Appointment", "Your account", "Visit details"].map((s, i) => (
              <li key={s} className={i + 1 < step ? "done" : i + 1 === step ? "cur" : undefined} aria-current={i + 1 === step ? "step" : undefined}>{s}</li>
            ))}
          </ol>
        )}

        <div className="mb-dbody apple-scroll">
          {step === 1 && (
            <>
              <h3 className="mb-h3" ref={head} tabIndex={-1}>Clinic</h3>
              <div className="mb-radios" role="radiogroup" aria-label="Clinic">
                <label className="mb-radio"><input type="radio" name="clinic" /><span><strong>MYCURE Demo Branch - QC</strong><span className="mb-muted">120 Tomas Morato Avenue, Quezon City</span></span></label>
                <label className="mb-radio"><input type="radio" name="clinic" defaultChecked /><span><strong>MYCURE Demo Clinic</strong><span className="mb-muted">1 Ayala Avenue, Makati</span></span></label>
              </div>
              <h3 className="mb-h3">Service</h3>
              <div className="mb-card"><strong>{doctor.spec} Consultation</strong><span className="mb-muted">30 min · In person · Video call</span></div>
              <h3 className="mb-h3">Day <span className="mb-muted mb-sm">Nov 30 – Dec 6</span></h3>
              <div className="mb-days">
                {days.map((d) => (
                  <button key={d.n} type="button" className={`mb-day${d.n === 1 ? " on" : ""}`} disabled={d.off} aria-pressed={d.n === 1}>{d.d}<strong>{d.n}</strong></button>
                ))}
              </div>
              <p className="mb-dayline"><strong>Tuesday, December 1</strong><span className="mb-muted mb-sm">Times in GMT+8</span></p>
              <div className="mb-times" role="group" aria-label="Afternoon">
                {times.map((t) => (
                  <button key={t} type="button" className={`mb-time${time === t ? " on" : ""}`} aria-pressed={time === t} onClick={() => { setTime(t); setSt("time-chosen") }}>{t}</button>
                ))}
              </div>
            </>
          )}

          {(step === 2 || st === "visit-details" || st === "sending") && (
            <>
              <dl className="mb-sum">
                <div><dt>When</dt><dd><strong>{when}</strong><span className="mb-muted">{doctor.spec} Consultation · 30 min · GMT+8</span></dd><button type="button" className="mb-link" onClick={() => setSt("time-chosen")}>Change</button></div>
                <div><dt>Where</dt><dd><strong>MYCURE Demo Clinic</strong><span className="mb-muted">1 Ayala Avenue, Makati, Metro Manila</span></dd><a className="mb-link" href="https://maps.google.com/?q=1+Ayala+Avenue+Makati">Directions</a></div>
                {step === 3 && (
                  <div><dt>For</dt><dd><strong>Ana Reyes</strong><span className="mb-muted">Booking for someone else? Call the clinic.</span><a className="mb-link" href="tel:+63281234500">Call +63 2 8123 4500</a></dd><button type="button" className="mb-link" onClick={() => setSt("sign-in")}>Sign out</button></div>
                )}
              </dl>
              {step === 2 ? (
                <form onSubmit={(e) => { e.preventDefault(); setAccount(st === "create-account" ? "create-account" : "sign-in"); setSt("visit-details") }}>
                  {st === "create-account" ? (
                    <h3 className="mb-h3" ref={head} tabIndex={-1}>Create an account to send your request</h3>
                  ) : (
                    <h3 className="mb-h3" ref={head} tabIndex={-1}>Sign in to send your request</h3>
                  )}
                  <p className="mb-muted">New here? Create an account in a minute. You’ll follow the request in My bookings.</p>
                  <div className="mb-seg" role="group" aria-label="Account">
                    <button type="button" aria-pressed={st === "sign-in"} onClick={() => setSt("sign-in")}>Sign in</button>
                    <button type="button" aria-pressed={st === "create-account"} onClick={() => setSt("create-account")}>Create account</button>
                  </div>
                  {st === "create-account" && (
                    <>
                      <label className="mb-lbl">First name<input className="mb-in" autoComplete="given-name" /></label>
                      <label className="mb-lbl">Last name<input className="mb-in" autoComplete="family-name" /></label>
                    </>
                  )}
                  <label className="mb-lbl">Email<input className="mb-in" type="email" autoComplete="email" /></label>
                  <label className="mb-lbl">
                    <span className="mb-split">Password{st === "sign-in" && <a className="mb-link" href="#forgot">Forgot password?</a>}</span>
                    <input className="mb-in" type="password" autoComplete={st === "sign-in" ? "current-password" : "new-password"} />
                  </label>
                  <button className="pill mb-wide" type="submit">{st === "sign-in" ? "Sign in" : "Create account"}</button>
                  <p className="mb-muted mb-sm">Work at a clinic? <a className="mb-link" href="https://mycure.localfirsthealth.com">Clinic log in</a></p>
                </form>
              ) : (
                <>
                  <h3 className="mb-h3" ref={head} tabIndex={-1}>Visit details</h3>
                  <fieldset className="mb-meet">
                    <legend className="mb-h3">How would you like to meet?</legend>
                    <label className="mb-opt2"><input type="radio" name="meet" defaultChecked />In person</label>
                    <label className="mb-opt2"><input type="radio" name="meet" />Video call</label>
                  </fieldset>
                  <label className="mb-lbl">Mobile number<input className="mb-in" defaultValue="0917 123 4567" inputMode="tel" autoComplete="tel" /></label>
                  <label className="mb-lbl">Reason for visit <span className="mb-muted">(optional)</span><textarea className="mb-in" rows={3} /></label>
                </>
              )}
            </>
          )}

          {st === "confirmation" && (
            <>
              <div className="mb-done" role="status"><span className="mb-ok" aria-hidden="true">✓</span><h3 className="mb-h2" ref={head} tabIndex={-1}>Request sent</h3><p className="mb-muted">Dr. {surname} will review your request. The answer appears in My bookings.</p></div>
              <h3 className="mb-h3 mb-split">Your appointment <span className="mb-badge">Pending</span></h3>
              <dl className="mb-sum mb-sum--plain">
                <div><dt>Service</dt><dd>{doctor.spec} Consultation</dd></div>
                <div><dt>When</dt><dd>{when}<span className="mb-muted">GMT+8</span></dd></div>
                <div><dt>Where</dt><dd>MYCURE Demo Clinic<span className="mb-muted">1 Ayala Avenue, Makati</span><a className="mb-link" href="https://maps.google.com/?q=1+Ayala+Avenue+Makati">Get directions →</a></dd></div>
                <div><dt>Duration</dt><dd>30 minutes</dd></div>
              </dl>
              <h3 className="mb-h3">What happens next</h3>
              <ol className="mb-next">
                <li>The clinic reviews your request. A request it hasn’t accepted by the visit time is declined.</li>
                <li>The clinic’s answer appears in My bookings. It changes to Confirmed once the clinic accepts it, and you can cancel from there.</li>
                <li>No payment is taken on this site. You settle at the clinic.</li>
              </ol>
            </>
          )}
        </div>

        {st !== "confirmation" && (
          <footer className="mb-dfoot">
            {step > 1 ? (
              <button className="mb-back" type="button" onClick={back}>‹ Back</button>
            ) : st === "appointment" ? (
              <p className="mb-muted">Pick a time to continue</p>
            ) : (
              <p><strong>{when}</strong><br /><span className="mb-muted">{doctor.spec} Consultation</span></p>
            )}
            {step !== 2 && (
              <button className="pill" type="button" disabled={st === "appointment" || st === "sending"} aria-busy={st === "sending"} onClick={() => setSt(step === 1 ? "sign-in" : "sending")}>
                {step === 1 ? "Continue" : st === "sending" ? "Sending…" : "Request appointment"}
              </button>
            )}
          </footer>
        )}
      </dialog>
    </>
  )
}
