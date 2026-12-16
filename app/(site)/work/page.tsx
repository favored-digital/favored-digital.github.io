import type { Metadata } from "next"
import { Work } from "@/components/site/work"

export const metadata: Metadata = {
  title: "Work | Favored Digital",
  description:
    "Client websites by Favored Digital for coaches, executives, physicians, event stylists and software builders. Filter by industry or service and open any project.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return <Work />
}
