import type { Metadata } from "next"
import { Header } from "@/components/header"
import { ClientRequestForm } from "@/components/client-request-form"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Request Edits | favored.digital",
  description: "Current clients can request small monthly content edits.",
  robots: { index: false },
}

export default function EditsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ClientRequestForm type="edits" />
      <Footer />
    </main>
  )
}
