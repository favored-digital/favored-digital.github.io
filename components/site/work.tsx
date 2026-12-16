"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import { projects as P, poster, site, type Project } from "./projects"

type Group = "ind" | "svc"

const tilt = [-2.2, 1.6, -1.2, 2.4]
const drop = ["0px", "14px", "4px", "20px"]
const uniq = (k: Group) => [...new Set(P.flatMap((p) => p[k]))].sort()
const options = { ind: uniq("ind"), svc: uniq("svc") }

function Tags({ p }: { p: Project }) {
  return (
    <div className="tags">
      {p.ind.map((t) => <span key={t} className="tag">{t}</span>)}
      {p.vibe.map((t) => <span key={t} className="tag v">{t}</span>)}
    </div>
  )
}

export function Work() {
  const [sel, setSel] = useState<Record<Group, string[]>>({ ind: [], svc: [] })
  const [openPanel, setOpenPanel] = useState<Group | null>(null)
  const [view, setView] = useState<"grid" | "list">("grid")
  const [cur, setCur] = useState(0)
  const dlg = useRef<HTMLDialogElement>(null)
  const fl = useRef<HTMLDivElement>(null)
  const flImg = useRef<HTMLImageElement>(null)

  /* view, remembered between visits */
  useEffect(() => {
    try {
      const v = localStorage.getItem("fd-view")
      if (v === "grid" || v === "list") setView(v)
    } catch {}
  }, [])
  const changeView = (v: "grid" | "list") => {
    setView(v)
    try {
      localStorage.setItem("fd-view", v)
    } catch {}
  }

  /* filter panels close on outside click or Escape */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".panel, .fbtn")) setOpenPanel(null)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPanel(null)
    document.addEventListener("click", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  const toggle = (k: Group, v: string, on: boolean) =>
    setSel((s) => ({ ...s, [k]: on ? [...s[k], v] : s[k].filter((x) => x !== v) }))
  const reset = () => setSel({ ind: [], svc: [] })

  const list = P.filter(
    (p) =>
      (!sel.ind.length || p.ind.some((v) => sel.ind.includes(v))) &&
      (!sel.svc.length || p.svc.some((v) => sel.svc.includes(v))),
  )
  const filtered = sel.ind.length + sel.svc.length > 0

  /* project dialog, with a hash link per project */
  const show = useCallback((i: number) => {
    const n = (i + P.length) % P.length
    setCur(n)
    if (!dlg.current?.open) dlg.current?.showModal()
    if (location.hash !== "#" + P[n].id) history.replaceState(null, "", "#" + P[n].id)
  }, [])
  useEffect(() => {
    const fromHash = () => {
      const i = P.findIndex((p) => "#" + p.id === location.hash)
      if (i > -1) show(i)
    }
    fromHash()
    addEventListener("hashchange", fromHash)
    return () => removeEventListener("hashchange", fromHash)
  }, [show])
  const onClose = () => {
    if (P.some((p) => "#" + p.id === location.hash)) history.replaceState(null, "", location.pathname)
  }
  const open = (p: Project) => show(P.indexOf(p))

  /* list view: poster follows the cursor on fine pointers */
  const onListMove = (e: React.MouseEvent) => {
    if (!fl.current || !flImg.current || !matchMedia("(pointer:fine)").matches) return
    const r = (e.target as Element).closest<HTMLElement>(".row")
    if (!r) {
      fl.current.style.opacity = "0"
      return
    }
    if (flImg.current.getAttribute("src") !== r.dataset.img) flImg.current.src = r.dataset.img!
    fl.current.style.opacity = "1"
    fl.current.style.left = e.clientX + 130 + "px"
    fl.current.style.top = e.clientY + "px"
  }

  const p = P[cur]

  return (
    <section className="work wrap">
      <div className="work-head">
        <h1 className="disp">Work</h1>
        <p>
          Coaches, executives, physicians, event stylists and software builders trust Favored Digital with the site that
          carries their name. Every project here gets its own poster, the feeling of the brand on one sheet. Open any of
          them to see the live site.
        </p>
      </div>
      <div className="bar">
        <div className="bar-left">
          <div className="filters">
            {(["ind", "svc"] as Group[]).map((k) => (
              <button
                key={k}
                className="fbtn"
                aria-expanded={openPanel === k}
                aria-controls={"p-" + k}
                onClick={() => setOpenPanel((o) => (o === k ? null : k))}
              >
                {k === "ind" ? "Industry" : "Service"} <span className="n">{sel[k].length || ""}</span> +
              </button>
            ))}
            {(["ind", "svc"] as Group[]).map((k) => (
              <div
                key={k}
                className={"panel" + (openPanel === k ? " open" : "")}
                id={"p-" + k}
                role="group"
                aria-label={k === "ind" ? "Industry" : "Service"}
              >
                {options[k].map((v) => (
                  <label key={v}>
                    <input type="checkbox" checked={sel[k].includes(v)} onChange={(e) => toggle(k, v, e.target.checked)} />
                    {v}
                  </label>
                ))}
              </div>
            ))}
          </div>
          <button className="clear" hidden={!filtered} onClick={reset}>
            Clear filters
          </button>
          <span className="count">
            {list.length} {list.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <div className="view">
          View
          <button aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => changeView("grid")}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="2" y="2" width="7" height="7" />
              <rect x="11" y="2" width="7" height="7" />
              <rect x="2" y="11" width="7" height="7" />
              <rect x="11" y="11" width="7" height="7" />
            </svg>
          </button>
          <button aria-pressed={view === "list"} aria-label="List view" onClick={() => changeView("list")}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="2" y="3" width="16" height="2" />
              <rect x="2" y="9" width="16" height="2" />
              <rect x="2" y="15" width="16" height="2" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid" hidden={view !== "grid" || !list.length}>
        {list.map((p) => {
          const i = P.indexOf(p)
          return (
            <button
              key={p.id}
              className="card"
              style={{ "--r": tilt[i] + "deg", "--y": drop[i] } as CSSProperties}
              onClick={() => open(p)}
            >
              <div className="ph">
                <img src={poster(p)} alt={`Poster designed for ${p.name}`} loading="lazy" />
                <div className="peek">
                  <i></i>
                  <img src={site(p)} alt="" loading="lazy" />
                </div>
              </div>
              <h3>
                {p.name}
                <span aria-hidden="true">↗</span>
              </h3>
              <p>{p.line}</p>
              <Tags p={p} />
            </button>
          )
        })}
      </div>
      <div
        className="list"
        hidden={view !== "list" || !list.length}
        onMouseMove={onListMove}
        onMouseLeave={() => fl.current && (fl.current.style.opacity = "0")}
      >
        {list.map((p) => (
          <button key={p.id} className="row" data-img={poster(p)} onClick={() => open(p)}>
            <b>{p.name}</b>
            <span className="d">{p.line}</span>
            <span className="tags">
              {p.svc.map((t) => <span key={t} className="tag">{t}</span>)}
            </span>
            <span className="ar" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="empty" hidden={list.length > 0}>
        No projects found for that mix. Try a different filter, or <button onClick={reset}>clear them all</button>.
      </div>
      <div className="float" ref={fl}>
        <img alt="" ref={flImg} />
      </div>

      <dialog
        ref={dlg}
        aria-labelledby="d-name"
        onClose={onClose}
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") show(cur + 1)
          if (e.key === "ArrowLeft") show(cur - 1)
        }}
      >
        <button className="x" aria-label="Close" onClick={() => dlg.current?.close()}>
          ×
        </button>
        <div className="case">
          <div className="shot">
            <div className="frame">
              <div className="chrome">
                <i></i>
                <i></i>
                <i></i>
                <span>{p.host}</span>
              </div>
              <img src={site(p)} alt={"Home page of " + p.host} />
            </div>
            <img className="mini" src={poster(p)} alt="" />
          </div>
          <div className="txt">
            <h2 className="disp" id="d-name">{p.name}</h2>
            <p className="line">{p.line}</p>
            <div className="tags">
              {[...p.ind, ...p.svc].map((t) => <span key={t} className="tag">{t}</span>)}
              {p.vibe.map((t) => <span key={t} className="tag v">{t}</span>)}
            </div>
            <div>
              <strong>What we built</strong>
              <ul>
                {p.built.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
            <div>
              <a className="btn" href={p.url}>
                Visit the live site <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="nav2">
              <button onClick={() => show(cur - 1)}>← Previous</button>
              <button onClick={() => show(cur + 1)}>Next →</button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  )
}
