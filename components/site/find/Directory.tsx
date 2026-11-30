"use client"
// Directory: lfh-storybook Website › MYCURE directory and booking (doctors, clinics, HMO filter, suggestions, no results).
// Open proposals shown at their defaults: no HMO counts, inset dividers.
import { useEffect, useRef, useState } from "react"
import { clinics, doctors, hmos, initials, specialties } from "./data"

const has = (hay: string, q: string) => hay.toLowerCase().includes(q.trim().toLowerCase())

export function Directory() {
  const [tab, setTab] = useState<"doctors" | "clinics">("doctors")
  const [where, setWhere] = useState("")
  const [what, setWhat] = useState("")
  const [suggest, setSuggest] = useState(false)
  const [hmo, setHmo] = useState<string | null>(null)
  const [active, setActive] = useState(-1)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [hmoOpen, setHmoOpen] = useState(false)
  const chip = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const resultsHead = useRef<HTMLHeadingElement>(null)

  // ?tab=clinics&hmo=Maxicare&where=Baguio&q=Neurosurgery opens a state directly (review links and screenshots).
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    if (p.get("tab") === "clinics") setTab("clinics")
    setHmo(p.get("hmo"))
    setWhere(p.get("where") ?? "")
    setWhat(p.get("q") ?? "")
    if (p.has("suggest")) setSuggest(true)
  }, [])

  useEffect(() => {
    if (!hmoOpen) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return
        setHmoOpen(false)
        trigger.current?.focus()
      } else if (!chip.current?.contains(e.target as Node)) setHmoOpen(false)
    }
    document.addEventListener("click", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("click", close)
      document.removeEventListener("keydown", close)
    }
  }, [hmoOpen])

  const docs = doctors.filter((d) => has(d.city, where) && has(`${d.name} ${d.spec} ${d.tags}`, what))
  const cls = clinics.filter((c) => has(c.city, where) && has(`${c.name} ${c.kind} ${c.tags}`, what) && (!hmo || c.hmo.includes(hmo)))
  const n = tab === "doctors" ? docs.length : cls.length
  const noun = tab === "doctors" ? "doctors" : "clinics"

  const TABS = ["doctors", "clinics"] as const
  const listOpen = suggest && !what
  const pick = (label: string) => { setWhat(label); setSuggest(false); setActive(-1) }
  // Tabs: arrows, Home and End move between tabs with roving tabindex (automatic activation).
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const j = (next + TABS.length) % TABS.length
    setTab(TABS[j])
    tabRefs.current[j]?.focus()
  }
  // Combobox: ArrowDown/Up move through suggestions, Enter picks, Escape closes and keeps focus in the input.
  const onComboKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      if (!listOpen) { setSuggest(true); setActive(0); return }
      const d = e.key === "ArrowDown" ? 1 : -1
      setActive((a) => (a + d + specialties.length) % specialties.length)
    } else if (e.key === "Enter" && listOpen && active >= 0) {
      e.preventDefault()
      pick(specialties[active].label)
    } else if (e.key === "Escape" && listOpen) {
      e.preventDefault()
      setSuggest(false); setActive(-1)
    }
  }

  return (
    <div className="mb">
      <p className="mb-demo" role="note">
        <strong>Demo data:</strong> these doctors, clinics and reviews are examples.
      </p>
      <section className="mb-hero" aria-labelledby="h-find">
        <h1 className="mb-h1" id="h-find">Find a doctor or clinic</h1>
        <p className="mb-sub">Search by specialty, name or city.</p>
        <div className="mb-tabs" role="tablist" aria-label="Results">
          {TABS.map((t, i) => (
            <button key={t} ref={(el) => { tabRefs.current[i] = el }} id={`find-tab-${t}`} role="tab" type="button" aria-selected={tab === t} tabIndex={tab === t ? 0 : -1} aria-controls="find-results" onClick={() => setTab(t)} onKeyDown={(e) => onTabKey(e, i)}>
              {t === "doctors" ? "Doctors" : "Clinics"}
            </button>
          ))}
        </div>
        <form className="mb-search" role="search" onSubmit={(e) => { e.preventDefault(); setSuggest(false) }}>
          <label className="mb-field">
            <span>Where</span>
            <input placeholder="City" value={where} onChange={(e) => setWhere(e.target.value)} />
          </label>
          <label className={`mb-field${suggest ? " is-active" : ""}`}>
            <span>Looking for</span>
            <input
              placeholder="Specialty, service or name"
              value={what}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={listOpen}
              aria-controls="find-suggest"
              aria-activedescendant={listOpen && active >= 0 ? `find-opt-${active}` : undefined}
              onChange={(e) => { setWhat(e.target.value); setSuggest(true); setActive(-1) }}
              onKeyDown={onComboKey}
              onFocus={() => setSuggest(true)}
              onBlur={() => { setSuggest(false); setActive(-1) }}
            />
          </label>
          <button className="mb-go" type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          </button>
          {listOpen && (
            <div className="mb-suggest">
              <p className="mb-cap" id="find-suggest-cap">Popular specialties</p>
              <div id="find-suggest" role="listbox" aria-labelledby="find-suggest-cap">
                {specialties.map((s, i) => (
                  // mousedown keeps focus in the input; click picks.
                  <div key={s.label} id={`find-opt-${i}`} role="option" aria-selected={i === active} className={`mb-opt${i === active ? " is-active" : ""}`} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(s.label)}>
                    <strong>{s.label}</strong><span>{s.n} doctors</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
        <p className="mb-sos">
          <strong>Medical emergency?</strong> Call <a href="tel:911">911</a> or go to the nearest ER.
        </p>
        <div className="mb-land" aria-hidden="true" />
      </section>

      <section className="mb-results" id="find-results" role="tabpanel" aria-labelledby={`find-tab-${tab}`}>
        <h2 className="vh" ref={resultsHead} tabIndex={-1} aria-live="polite">{n ? `${n} ${n === 1 ? noun.slice(0, -1) : noun}` : "No results"}</h2>
        {tab === "clinics" && (
          <div className="mb-chips">
            <div className="mb-chipwrap" ref={chip}>
              <button ref={trigger} type="button" className={`mb-chip${hmo ? " on" : ""}`} aria-expanded={hmoOpen} aria-controls="find-hmo" onClick={() => setHmoOpen(!hmoOpen)}>
                {hmo ? `HMO: ${hmo}` : "HMO"}
              </button>
              {hmoOpen && (
                <div className="mb-pop" id="find-hmo" role="group" aria-label="HMO">
                  {hmos.map((h) => (
                    <button key={h} type="button" aria-pressed={hmo === h} className="mb-popitem" onClick={() => { setHmo(h); setHmoOpen(false); trigger.current?.focus() }}>
                      {h}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {hmo && <button type="button" className="mb-link" onClick={() => { setHmo(null); trigger.current?.focus() }}>Clear</button>}
          </div>
        )}

        {n === 0 ? (
          <div className="mb-empty">
            <h2>
              No {noun}
              {where.trim() && ` in ${where.trim()}`}
              {what.trim() && ` for “${what.trim()}”`}
            </h2>
            <p>Try another city, or search everywhere.</p>
            <button className="mb-ghost" type="button" onClick={() => { setWhere(""); setHmo(null); requestAnimationFrame(() => resultsHead.current?.focus()) }}>Search everywhere</button>
          </div>
        ) : tab === "clinics" ? (
          <ul className="mb-grid">
            {cls.map((c) => (
              <li key={c.name} className="mb-row">
                <span className="mb-tile" style={{ background: c.color }} aria-hidden="true">{initials(c.name)}</span>
                <div className="mb-body">
                  <strong>{c.name}</strong>
                  {c.kind && <span className="mb-muted">{c.kind}</span>}
                  <span>{c.city}</span>
                  <span>Accepts {c.hmo.join(", ")}</span>
                  <span className="mb-muted mb-clamp">{c.tags}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mb-list">
            {docs.map((d) => (
              <li key={d.slug} className="mb-row">
                <span className="mb-avatar" aria-hidden="true">{initials(d.name)}</span>
                <a className="mb-body" href={`/find/doctors/${d.slug}`}>
                  <span><strong>{d.name}</strong><span className="mb-muted">, {d.cred}</span></span>
                  <span className="mb-muted">{d.spec}</span>
                  <span>{d.city}</span>
                  <span className="mb-muted mb-clamp">{d.tags}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
