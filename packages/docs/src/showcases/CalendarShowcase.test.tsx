import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

vi.mock("@registry/ui/button", async () => {
  return await import("../../../../registry/ui/button")
})

vi.mock("@/registry/ui/button", async () => {
  return await import("../../../../registry/ui/button")
})

vi.mock("@registry/ui/calendar", async () => {
  return await import("../../../../registry/ui/calendar")
})

vi.mock("@registry/ui/popover", async () => {
  return await import("../../../../registry/ui/popover")
})

import { CalendarOverviewDemo } from "./CalendarShowcase"

describe("CalendarOverviewDemo", () => {
  it("highlights the date picker trigger border and surface while the popover is expanded", () => {
    const html = renderToStaticMarkup(<CalendarOverviewDemo />)

    expect(html).toContain("aria-expanded:border-primary/55")
    expect(html).toContain("aria-expanded:bg-selection-bg")
  })

  it("keeps the placeholder text muted while the popover is expanded", () => {
    const html = renderToStaticMarkup(<CalendarOverviewDemo />)

    expect(html).toContain("aria-expanded:text-muted-foreground")
    expect(html).toContain("aria-expanded:hover:text-muted-foreground")
  })
})
