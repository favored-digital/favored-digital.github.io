import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { projects, poster } from "@/components/site/projects"
import { LegacyHashRedirect } from "@/components/site/legacy-hash"

const spots = [
  ["-1deg", "2%", "4%"],
  ["5deg", "22%", "30%"],
  ["-6deg", "0%", "56%"],
  ["3deg", "26%", "70%"],
]
const strip = ["Custom development", "UI/UX design", "Maintenance & support", "Remote, worldwide", "AI engineering"]

export const metadata: Metadata = {
  title: "Favored Digital | Custom Web Development for Ambitious Brands",
  alternates: { canonical: "/" },
}

export default function Home() {
  const half = (copy: number) =>
    strip.map((t) => (
      <span key={`${copy}-${t}`}>
        {t}
        <i>✦</i>
      </span>
    ))

  return (
    <>
      <LegacyHashRedirect />
      <section className="hero wrap">
        <div className="badge" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs>
              <path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
            </defs>
            <text fontSize="8.4" fontWeight="600" fill="currentColor" style={{ fontFamily: "var(--sans)" }}>
              {/* textLength spreads the phrase evenly around the whole circle (circumference ~289) */}
              <textPath href="#circ" textLength="286" lengthAdjust="spacing">
                CUSTOM WEB DEVELOPMENT ✦ FOR AMBITIOUS BRANDS ✦
              </textPath>
            </text>
          </svg>
          <b>
            <img src="/brand/favored-digital-mark.svg" alt="" />
          </b>
        </div>
        <div className="disp big" aria-label="Favored">
          {"FAVORED".split("").map((c, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties} aria-hidden="true">
              {c}
            </span>
          ))}
        </div>
        <div className="hero-row">
          <div>
            <h1>
              Digital experiences that <i>elevate your brand.</i>
            </h1>
            <p className="lede">
              Custom web development for ambitious brands. Every site is designed, engineered and looked after from the
              first sketch to the day it goes live, and long after.
            </p>
            <div className="btns">
              <Link className="btn" href="/work">
                See the work <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn ghost" href="/contact">
                Start a project
              </Link>
            </div>
          </div>
          <div className="wall" aria-label="Recent projects">
            {projects.map((p, i) => (
              <Link
                key={p.id}
                className="pin"
                href={`/work#${p.id}`}
                style={{ "--r": spots[i][0], "--t": spots[i][1], "--l": spots[i][2] } as CSSProperties}
                aria-label={`Open ${p.name}`}
              >
                <img src={poster(p)} alt={`Poster for ${p.name}`} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="marq" aria-hidden="true">
        <div>
          {half(1)}
          {half(2)}
        </div>
      </div>
    </>
  )
}
