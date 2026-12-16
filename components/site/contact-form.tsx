"use client"

import { useState, type FormEvent } from "react"

type Status = "idle" | "sending" | "ok" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(
      [...new FormData(form).entries()].map(([k, v]) => [k, String(v).trim()]),
    )
    setStatus("sending")
    try {
      const res = await fetch("https://formspree.io/f/mvzvgrzb", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus("ok")
    } catch {
      setStatus("error")
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        First name
        <input id="c-first" name="firstName" required autoComplete="given-name" />
      </label>
      <label>
        Last name
        <input id="c-last" name="lastName" required autoComplete="family-name" />
      </label>
      <label>
        Email
        <input id="c-email" name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Organization <span className="opt">(optional)</span>
        <input id="c-org" name="organization" autoComplete="organization" />
      </label>
      <label className="full">
        Tell me about your project
        <textarea
          id="c-msg"
          name="message"
          required
          placeholder="What are you building, who is it for, and when do you need it?"
        />
      </label>
      <div className="full">
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send it over"} <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className={"sent" + (status === "ok" ? " ok" : status === "error" ? " err" : "")} role="status" hidden={status === "idle" || status === "sending"}>
        {status === "ok" && "Thanks, your message is on its way. You'll hear back within 24 hours."}
        {status === "error" && "That didn't send. Please try again, or email tiana@favored.digital directly."}
      </p>
    </form>
  )
}
