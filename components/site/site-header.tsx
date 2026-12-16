"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const tabs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/")

  return (
    <header>
      <div className="wrap">
        <Link className="brand" href="/">
          <img src="/brand/favored-digital-logo-horizontal.svg" alt="Favored Digital" width={218} height={40} />
        </Link>
        <nav id="site-nav" aria-label="Main" className={open ? "open" : undefined}>
          {tabs.map((t) => (
            <Link key={t.href} href={t.href} aria-current={isActive(t.href) ? "page" : undefined}>
              {t.label}
            </Link>
          ))}
        </nav>
        <Link className="cta-box" href="/contact">Start a project</Link>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  )
}
