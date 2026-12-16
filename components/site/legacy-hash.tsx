"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { projects } from "./projects"

// The site used to be one long page, and invoices, emails and the /revisions and /edits pages
// link to /#about, /#contact and so on. Send those to the page that now holds the section.
const moved: Record<string, string> = {
  "#work": "/work",
  "#industries": "/work",
  "#services": "/services",
  "#process": "/services#process",
  "#about": "/about",
  "#team": "/about#team",
  "#contact": "/contact",
}

export function LegacyHashRedirect() {
  const router = useRouter()
  useEffect(() => {
    const go = () => {
      const h = location.hash
      const to = moved[h] ?? (projects.some((p) => "#" + p.id === h) ? "/work" + h : null)
      if (to) router.replace(to)
    }
    go()
    addEventListener("hashchange", go)
    return () => removeEventListener("hashchange", go)
  }, [router])
  return null
}
