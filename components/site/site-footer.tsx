import Link from "next/link"

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="row1">
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav aria-label="Elsewhere">
            <a href="https://tianahorn.com">tianahorn.com</a>
            <a href="https://www.linkedin.com/in/tiana-horn">LinkedIn</a>
            <a href="mailto:tiana@favored.digital">tiana@favored.digital</a>
          </nav>
        </div>
        <p className="wm">Favored<i>.</i></p>
        <small>© 2026 Favored Digital. All rights reserved. All favors returned.</small>
      </div>
    </footer>
  )
}
