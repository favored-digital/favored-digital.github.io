import type { Metadata } from "next"
import { Header } from "@/components/header"
import { ClientRequestForm } from "@/components/client-request-form"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Request Revisions | favored.digital",
  description: "Current clients can request website revisions within 90 days of launch.",
  robots: { index: false },
}

export default function RevisionsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ClientRequestForm type="revisions" />
      <Footer />
    </main>
  )
}
