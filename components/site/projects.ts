// Portfolio projects. Each needs assets/poster-<img>.jpg and assets/site-<img>.jpg in public/.
export type Project = {
  id: string
  name: string
  img: string
  url: string
  host: string
  line: string
  ind: string[]
  svc: string[]
  vibe: string[]
  built: string[]
}

export const projects: Project[] = [
  {
    id: "toyin-tofade",
    name: "Toyin Tofade",
    img: "toyin",
    url: "https://toyintofade.com/",
    host: "toyintofade.com",
    line: "Personal brand site for a president emerita, executive coach and board advisor",
    ind: ["Higher education", "Leadership & coaching"],
    svc: ["Custom development", "UI/UX design"],
    vibe: ["Regal", "Editorial"],
    built: [
      "Navy-and-gold identity with an arched portrait hero",
      "Five areas of impact, set in Roman numerals",
      "Results cards built around real report covers",
      "Speaking gallery and a Request to Speak flow",
    ],
  },
  {
    id: "visionarymd",
    name: "VisionaryMD",
    img: "vmd",
    url: "https://www.visionarymd.com/",
    host: "visionarymd.com",
    line: "Workshop and year-long program site for a physician career coach",
    ind: ["Healthcare & medical", "Leadership & coaching"],
    svc: ["Custom development", "UI/UX design", "Email sign-up"],
    vibe: ["Warm", "Aspirational"],
    built: [
      "Free five-evening workshop with a sign-up form that asks for practice setting",
      "Evening-by-evening schedule cards",
      "Year-long program details: dates, format and pricing",
      "Portrait-led layout in deep indigo and gold",
    ],
  },
  {
    id: "favored-events",
    name: "Favored Events",
    img: "fev",
    url: "https://www.favored-events.com/",
    host: "favored-events.com",
    line: "Booking site for an event decor and styling studio",
    ind: ["Events & weddings"],
    svc: ["Custom development", "UI/UX design"],
    vibe: ["Bold", "Celebratory"],
    built: [
      "Occasion picker that swaps photos and copy for each celebration",
      "Portfolio filtered by event type",
      "Two-minute inquiry quiz",
      "Reviews carousel and a now-booking badge",
    ],
  },
  {
    id: "specai",
    name: "specAI",
    img: "spec",
    url: "https://spec-writer.favored-digital01.workers.dev/welcome",
    host: "spec-writer.favored-digital01.workers.dev",
    line: "Product story and prototype web app that turns a building model into a Project Manual",
    ind: ["Construction & architecture", "AI & software"],
    svc: ["Web app", "Custom development", "UI/UX design"],
    vibe: ["Tech-y", "Blueprint"],
    built: [
      "Five-step scroll story: Model, Read, Match, Draft, Seal",
      "3D building preview drawn in WebGL",
      "Reads IFC models, COBie workbooks and schedules",
      "Runs on Cloudflare Workers",
    ],
  },
]

export const poster = (p: Project) => `/assets/poster-${p.img}.jpg`
export const site = (p: Project) => `/assets/site-${p.img}.jpg`
