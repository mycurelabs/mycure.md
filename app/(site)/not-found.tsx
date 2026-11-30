export const metadata = { title: "Page not found | MYCURE", robots: { index: false, follow: false } }

export default function NotFound() {
  return (
    <main id="top" tabIndex={-1}>
      <section className="sub-hero light">
        <div className="wrap">
          <h1 className="display page-title">This page could not be found.</h1>
          <p className="definition">The address may have changed. Start from the home page or see all modules.</p>
          <a className="cta" href="/">Go to the home page</a>
        </div>
      </section>
    </main>
  )
}
