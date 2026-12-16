import type { Metadata } from "next"
import { Team } from "@/components/site/team"

export const metadata: Metadata = {
  title: "About | Favored Digital",
  description:
    "Favored Digital is led by Tiana Horn, AI architect, software engineer and cofounder, with LaQuan Jordan as account executive.",
  alternates: { canonical: "/about" },
}

const industries = ["E-commerce", "Nonprofit", "Government compliance", "Weddings & events", "Coaching", "Healthcare"]

export default function AboutPage() {
  return (
    <>
      <section className="about">
        <div className="wrap">
          <div>
            <h1>
              Hi, I&apos;m Tiana. <i>I build the sites.</i>
            </h1>
            <p>
              Favored Digital is led by Tiana Horn, AI architect, software engineer and cofounder. She brings more than
              seven years of software and web development, mostly in e-commerce, nonprofits, government compliance and
              the wedding industry, and now focuses on AI engineering.
            </p>
            <p>
              The work cares about two things equally: how well it is built, and whether it moves the business forward.
              Most clients stay on for the long haul, because a good site keeps growing with the brand behind it.
            </p>
            <div className="inds">
              {industries.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="links">
              <a href="https://tianahorn.com">tianahorn.com ↗</a>
              <a href="https://www.linkedin.com/in/tiana-horn">LinkedIn ↗</a>
            </div>
          </div>
          <div className="facts">
            <div>
              <b>7+</b>
              <span>years building software and websites</span>
            </div>
            <div>
              <b>24h</b>
              <span>reply time on every new inquiry</span>
            </div>
            <div>
              <b>∞</b>
              <span>remote, working with clients worldwide</span>
            </div>
          </div>
        </div>
      </section>
      <Team />
    </>
  )
}
