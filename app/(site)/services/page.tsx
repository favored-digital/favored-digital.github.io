import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services | Favored Digital",
  description:
    "Custom development, UI/UX design and ongoing maintenance and support, delivered in three steps: discovery, development and launch.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <>
      <section className="svc">
        <div className="wrap">
          <h1 className="disp">
            What we <i>make</i>
          </h1>
          <div className="svc-grid">
            <article>
              <span className="w">Build.</span>
              <h2>Custom development</h2>
              <p>Bespoke websites built from the ground up, with clean, maintainable code and no template holding you back.</p>
            </article>
            <article>
              <span className="w">Design.</span>
              <h2>UI/UX design</h2>
              <p>Interfaces that pull people in and move them toward what your business needs: a booking, a sign-up, a call.</p>
            </article>
            <article>
              <span className="w">Care.</span>
              <h2>Maintenance &amp; support</h2>
              <p>Ongoing updates, security and performance care, so the site keeps working as hard on day 400 as on launch day.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="proc wrap" id="process">
        <div className="proc-head">
          <h2 className="disp">Process</h2>
          <p>Three steps, no mystery. You always know what is happening and what comes next.</p>
        </div>
        <div className="track">
          <div className="step">
            <h3>Discovery</h3>
            <p>We learn your goals, your audience and your vision, then agree on what the site has to do for your business.</p>
          </div>
          <div className="step">
            <h3>Development</h3>
            <p>Your site is built with clean, maintainable code, and you see real progress along the way, not just a final reveal.</p>
          </div>
          <div className="step">
            <h3>
              <i>Launch.</i>
            </h3>
            <p>Tested across devices and browsers, then deployed. After launch, the care plan keeps it fast, secure and current.</p>
          </div>
        </div>
      </section>
    </>
  )
}
