import { IconCheck } from "@tabler/icons-react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "./timeline"

describe("Timeline", () => {
  it("marks steps up to activeStep as completed and defaults to vertical orientation", () => {
    const html = renderToStaticMarkup(
      <Timeline defaultValue={2}>
        <TimelineItem step={1}>
          <TimelineHeader>
            <TimelineDate>2026-03-01</TimelineDate>
            <TimelineTitle>Dataset ingested</TimelineTitle>
          </TimelineHeader>
          <TimelineIndicator />
          <TimelineSeparator />
          <TimelineContent>Imported 12,480 vector parcels.</TimelineContent>
        </TimelineItem>
        <TimelineItem step={2}>
          <TimelineHeader>
            <TimelineDate>2026-03-02</TimelineDate>
            <TimelineTitle>Spatial index built</TimelineTitle>
          </TimelineHeader>
          <TimelineIndicator />
          <TimelineSeparator />
          <TimelineContent>Generated R-tree index in EPSG:4326.</TimelineContent>
        </TimelineItem>
        <TimelineItem step={3}>
          <TimelineHeader>
            <TimelineDate>2026-03-03</TimelineDate>
            <TimelineTitle>Publish tile layer</TimelineTitle>
          </TimelineHeader>
          <TimelineIndicator />
          <TimelineSeparator />
          <TimelineContent>Queued for CDN distribution.</TimelineContent>
        </TimelineItem>
      </Timeline>,
    )

    expect(html).toContain('data-slot="timeline"')
    expect(html).toContain('data-orientation="vertical"')
    expect(html.match(/data-completed=""/g)).toHaveLength(2)
    expect(html).toContain('data-slot="timeline-date"')
    expect(html).toContain('data-slot="timeline-title"')
    expect(html).toContain('data-slot="timeline-content"')
    expect(html).toContain('data-slot="timeline-indicator"')
    expect(html).toContain('data-slot="timeline-separator"')
  })

  it("supports horizontal orientation, controlled value, indicator variants, and render prop", () => {
    const html = renderToStaticMarkup(
      <Timeline orientation="horizontal" value={1}>
        <TimelineItem step={1}>
          <TimelineHeader>
            <TimelineDate render={<span />}>Step 1</TimelineDate>
            <TimelineTitle>Validate geometry</TimelineTitle>
          </TimelineHeader>
          <TimelineIndicator variant="icon">
            <IconCheck />
          </TimelineIndicator>
          <TimelineSeparator />
          <TimelineContent>All polygons passed topology checks.</TimelineContent>
        </TimelineItem>
        <TimelineItem step={2}>
          <TimelineHeader>
            <TimelineDate>Step 2</TimelineDate>
            <TimelineTitle>Build pyramids</TimelineTitle>
          </TimelineHeader>
          <TimelineIndicator variant="dot" />
          <TimelineSeparator />
          <TimelineContent>Pending execution.</TimelineContent>
        </TimelineItem>
      </Timeline>,
    )

    expect(html).toContain('data-orientation="horizontal"')
    expect(html.match(/data-completed=""/g)).toHaveLength(1)
    expect(html).toContain('<span class="')
    expect(html).toContain('data-variant="icon"')
    expect(html).toContain('data-variant="dot"')
  })

  it("throws when TimelineItem is rendered outside Timeline", () => {
    expect(() =>
      renderToStaticMarkup(
        <TimelineItem step={1}>
          <TimelineTitle>Orphan</TimelineTitle>
        </TimelineItem>,
      ),
    ).toThrow("useTimeline must be used within a Timeline")
  })
})
