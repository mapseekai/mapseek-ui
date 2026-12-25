import { IconCheck, IconLoader2 } from "@tabler/icons-react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace"

describe("Trace", () => {
  it("renders status lines with titles, descriptions, and icons", () => {
    const html = renderToStaticMarkup(
      <Trace>
        <TraceLine status="running">
          <TraceIcon>
            <IconLoader2 />
          </TraceIcon>
          <TraceTitle>Analyzing parcel overlay</TraceTitle>
          <TraceDescription>1.2s</TraceDescription>
        </TraceLine>
        <TraceLine status="error">
          <TraceTitle>Tile cache fetch failed</TraceTitle>
        </TraceLine>
        <TraceLine status="pending">
          <TraceTitle>Waiting for export</TraceTitle>
        </TraceLine>
      </Trace>,
    )

    expect(html).toContain("Analyzing parcel overlay")
    expect(html).toContain("1.2s")
    expect(html).toContain('data-slot="trace-line" data-status="running"')
    expect(html).toContain('data-slot="trace-line" data-status="error"')
    expect(html).toContain('data-slot="trace-line" data-status="pending"')
  })

  it("renders collapsible trace details with expanded state when defaultOpen is set", () => {
    const html = renderToStaticMarkup(
      <Trace>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <IconCheck />
              </TraceIcon>
              <TraceTitle>Queried spatial index</TraceTitle>
              <TraceDescription>42ms</TraceDescription>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            Returned 128 intersecting parcels in EPSG:4326.
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>,
    )

    expect(html).toContain('data-slot="trace-collapsible-trigger"')
    expect(html).toContain('aria-expanded="true"')
    expect(html).toContain("Queried spatial index")
    expect(html).toContain("Returned 128 intersecting parcels in EPSG:4326.")
  })
})
