import type { Metadata } from "next"
import { ContactForm } from "@/components/site/contact-form"

export const metadata: Metadata = {
  title: "Contact | Favored Digital",
  description: "Start a project with Favored Digital. Remote, worldwide, with a reply within 24 hours.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <section className="contact">
      <div className="wrap">
        <div>
          <h1 className="disp">
            Let&apos;s start <i>planning.</i>
          </h1>
          <div className="info">
            <span>
              Email: <a href="mailto:tiana@favored.digital">tiana@favored.digital</a>
            </span>
            <span>Remote, worldwide</span>
            <span>Replies within 24 hours</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
