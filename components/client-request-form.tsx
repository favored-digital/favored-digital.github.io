"use client"

import { useState } from "react"
import { Send, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

type RequestType = "revisions" | "edits"

const content: Record<
  RequestType,
  {
    eyebrow: string
    title: string
    intro: string
    examples: string[]
    detailsLabel: string
    detailsPlaceholder: string
    acknowledgement: string
    subject: string
  }
> = {
  revisions: {
    eyebrow: "Revisions",
    title: "Request website revisions",
    intro:
      "Revisions are changes to the pages and features on your invoice, sent together as one set, during the 90 days after your site is hosted on your domain.",
    examples: [
      "Rewording copy",
      "Swapping photos",
      "Adjusting colors, fonts or layout",
      "Reordering sections",
      "Fixing anything after launch",
    ],
    detailsLabel: "Your revisions",
    detailsPlaceholder:
      "List every change you'd like, grouped by page. For example:\n\nHome page\n- Reword the headline to ...\n- Move the testimonials above the services section\n\nAbout page\n- Swap the team photo",
    acknowledgement:
      "I've included all of my revisions in this request as one set, and my site has been hosted on my domain for 90 days or less.",
    subject: "Revision request",
  },
  edits: {
    eyebrow: "Edits",
    title: "Request an edit",
    intro:
      "Edits are small content updates after launch, up to 30 minutes of work a month. Unused time does not carry over.",
    examples: [
      "Changing a date or price",
      "Swapping one photo",
      "Updating a testimonial",
      "Fixing a typo",
      "Adding a line to an existing page",
    ],
    detailsLabel: "What would you like changed?",
    detailsPlaceholder:
      "Describe the edit and where it is. For example:\n\nOn the Pricing page, change the Standard package from $500 to $550.",
    acknowledgement:
      "I understand edits include up to 30 minutes of work a month, and unused time does not carry over.",
    subject: "Edit request",
  },
}

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  website: "",
  pages: "",
  details: "",
  fileLinks: "",
}

export function ClientRequestForm({ type }: { type: RequestType }) {
  const copy = content[type]
  const [formData, setFormData] = useState(initialFormData)
  const [acknowledged, setAcknowledged] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(false)

    try {
      const response = await fetch("https://formspree.io/f/mvzvgrzb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          requestType: copy.subject,
          acknowledged,
          _subject: `${copy.subject} from ${formData.firstName} ${formData.lastName}`,
          _replyto: formData.email,
        }),
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        setError(true)
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - What's Included */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-primary" />
              <p className="text-primary font-medium tracking-wide uppercase text-sm">
                {copy.eyebrow}
              </p>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-medium leading-tight text-balance mb-6">
              {copy.title}
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {copy.intro}
            </p>

            <div className="p-6 rounded-lg bg-card border border-border">
              <p className="text-sm font-medium mb-4">Examples</p>
              <ul className="space-y-3">
                {copy.examples.map((example) => (
                  <li key={example} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{example}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Request Form */}
          <div className="p-8 rounded-xl bg-card border border-border">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-medium mb-2">
                  Request Received!
                </h3>
                <p className="text-muted-foreground">
                  Thank you. I&apos;ll confirm your request within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="firstName"
                      className="text-sm font-medium text-muted-foreground"
                    >
                      First Name
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="lastName"
                      className="text-sm font-medium text-muted-foreground"
                    >
                      Last Name
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="bg-background"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="website"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Website URL
                  </label>
                  <Input
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    required
                    placeholder="yourwebsite.com"
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="pages"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Page(s) to Update
                  </label>
                  <Input
                    id="pages"
                    name="pages"
                    value={formData.pages}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Home, About, Pricing"
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="details"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    {copy.detailsLabel}
                  </label>
                  <Textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    required
                    rows={type === "revisions" ? 10 : 5}
                    className="bg-background resize-y"
                    placeholder={copy.detailsPlaceholder}
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="fileLinks"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Links to New Photos or Files (Optional)
                  </label>
                  <Textarea
                    id="fileLinks"
                    name="fileLinks"
                    value={formData.fileLinks}
                    onChange={handleChange}
                    rows={2}
                    className="bg-background resize-none"
                    placeholder="Google Drive, Dropbox, etc."
                  />
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="acknowledged"
                    checked={acknowledged}
                    onCheckedChange={(checked) => setAcknowledged(checked === true)}
                    className="mt-0.5"
                  />
                  <label
                    htmlFor="acknowledged"
                    className="text-sm text-muted-foreground leading-relaxed"
                  >
                    {copy.acknowledgement}
                  </label>
                </div>
                {error && (
                  <p className="text-sm text-destructive">
                    Something went wrong. Please try again or email
                    tiana@favored.digital.
                  </p>
                )}
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting || !acknowledged}
                >
                  {isSubmitting ? "Sending..." : "Submit Request"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
