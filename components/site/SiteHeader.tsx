import { DEMO, LOGIN, booking, find, moduleGroups, solutions } from "./nav"

function Solutions() {
  return (
    <>
      {solutions.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
      <li><a href={booking[0]}>{booking[1]}</a></li>
      <li><a href={find[0]}>{find[1]}</a></li>
    </>
  )
}

function Modules({ p }: { p: string }) {
  return (
    <>
      {moduleGroups.map((g) => (
        <li key={g.id}>
          <span className="nav-label" id={`${p}-${g.id}`}>{g.label}</span>
          <ul aria-labelledby={`${p}-${g.id}`}>
            {g.items.map(([slug, label, sub]) => (
              <li key={slug}><a href={`/modules/${slug}`}>{label}{sub && <> <span className="nav-sub">{sub}</span></>}</a></li>
            ))}
          </ul>
        </li>
      ))}
      <li><a href="/modules">All modules</a></li>
    </>
  )
}

const Rest = () => (
  <>
    <li><a href="/maestro">Maestro</a></li>
    <li><a href="/pricing">Pricing</a></li>
    <li><a href={LOGIN}>Log in</a></li>
  </>
)

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="/">MYCURE</a>
        <nav className="nav-primary" aria-label="Primary">
          <ul className="nav-links">
            <li className="nav-item">
              <button type="button" className="nav-toggle" aria-expanded="false" aria-controls="nav-solutions">Solutions</button>
              <ul className="dropdown" id="nav-solutions" hidden><Solutions /></ul>
            </li>
            <li>
              <button type="button" className="nav-toggle" aria-expanded="false" aria-controls="nav-modules">Modules</button>
              <ul className="dropdown nav-groups nav-teams" id="nav-modules" hidden><Modules p="nm" /></ul>
            </li>
            <Rest />
          </ul>
        </nav>
        <button type="button" className="menu-toggle" aria-expanded="false" aria-controls="nav-drawer">Menu</button>
        <a className="cta" href={DEMO}>Book a demo</a>
      </div>
      <nav className="drawer" id="nav-drawer" aria-label="Mobile" hidden>
        <ul>
          <li>
            <button type="button" className="drawer-toggle" aria-expanded="false" aria-controls="drawer-solutions">Solutions</button>
            <ul className="sub" id="drawer-solutions" hidden><Solutions /></ul>
          </li>
          <li>
            <button type="button" className="drawer-toggle" aria-expanded="false" aria-controls="drawer-modules">Modules</button>
            <ul className="sub nav-groups nav-teams" id="drawer-modules" hidden><Modules p="dm" /></ul>
          </li>
          <Rest />
        </ul>
        <p className="drawer-cta"><a className="cta" href={DEMO}>Book a demo</a></p>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav className="foot-cols" aria-label="Footer">
          <div>
            <h2 className="foot-h" id="f-solutions">Solutions</h2>
            <ul aria-labelledby="f-solutions"><Solutions /></ul>
          </div>
          <div>
            <h2 className="foot-h" id="f-product">Product</h2>
            <ul aria-labelledby="f-product">
              {[["/modules", "Modules"], ["/modules/patient-flow", "Patient Flow"], ["/modules/pos", "POS"], ["/modules/inventory", "Inventory"], ["/modules/pharmacy", "Pharmacy"], ["/maestro", "Maestro"], ["/pricing", "Pricing"]].map(([h, l]) => <li key={h}><a href={h}>{l}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className="foot-h" id="f-legal">Legal</h2>
            <ul aria-labelledby="f-legal">
              <li><a href="/privacy-policy">Privacy</a></li>
              <li><a href="/terms-and-conditions">Terms</a></li>
            </ul>
          </div>
        </nav>
        <p className="foot-copy">© Team OPS Inc.</p>
      </div>
    </footer>
  )
}
