"use client"

import { useState, type CSSProperties } from "react"

const members = [
  {
    key: "laquan",
    name: "LaQuan Jordan",
    role: "Account executive",
    alt: "LaQuan Jordan, account executive",
    sway: { "--d": "3.4s", "--w": ".1s" },
    bio: "Your first conversation with Favored Digital. LaQuan shows you a preview of your site before you commit, explains the build and care plan, and books the project.",
    links: [
      { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/laquan-jordan-20a330104/" },
      { label: "laquan.jordan@favored.digital", href: "mailto:laquan.jordan@favored.digital" },
    ],
  },
  {
    key: "tiana",
    name: "Tiana Horn",
    role: "AI architect & software engineer",
    alt: "Tiana Horn, AI architect and software engineer",
    sway: { "--d": "3.9s", "--w": ".35s" },
    bio: "Cofounder. Architects and engineers every site, drawing on more than seven years in software and a focus on AI engineering, then keeps it fast, secure and current after launch.",
    links: [
      { label: "tianahorn.com ↗", href: "https://tianahorn.com" },
      { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/tiana-horn" },
    ],
  },
]

export function Team() {
  const [on, setOn] = useState<Record<string, boolean>>({})
  const flip = (k: string) => setOn((s) => ({ ...s, [k]: !s[k] }))

  return (
    <section className="team" id="team">
      <div className="wrap">
        <div className="team-head">
          <h2 className="disp">
            The <i>team</i>
          </h2>
          <p>
            Two people, one handoff. LaQuan is your first call: he walks you through a preview of your new site, answers
            your questions and gets the project on the calendar. Tiana designs it, builds it, launches it and keeps it in
            shape.
          </p>
        </div>
        <div className="rope">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 8 Q500 56 1000 8" fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="crew">
            {members.map((m) => (
              <div className="mem" key={m.key}>
                <div
                  className={"hang" + (on[m.key] ? " on" : "")}
                  tabIndex={0}
                  role="button"
                  aria-pressed={!!on[m.key]}
                  aria-label={`Reveal ${m.name}'s photo`}
                  style={m.sway as CSSProperties}
                  onClick={() => flip(m.key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      flip(m.key)
                    }
                  }}
                >
                  <div className="pp">
                    <img src={`/assets/team-${m.key}.jpg`} alt={m.alt} />
                    <img src={`/assets/team-${m.key}-color.jpg`} alt="" />
                  </div>
                </div>
                <h3>{m.name}</h3>
                <p className="r">{m.role}</p>
                <p>{m.bio}</p>
                <div className="lk">
                  {m.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="hint">Hover or tap a poster to clear it.</p>
      </div>
    </section>
  )
}
