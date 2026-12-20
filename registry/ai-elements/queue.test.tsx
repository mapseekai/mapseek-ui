import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import {
  Queue,
  QueueItem,
  QueueItemAction,
  QueueItemActions,
  QueueItemContent,
  QueueItemFile,
  QueueItemIndicator,
  QueueList,
  QueueSection,
  QueueSectionContent,
  QueueSectionLabel,
  QueueSectionTrigger,
} from "./queue"

describe("Queue", () => {
  it("presents ordered items in a named list with visible, named buttons", () => {
    const html = renderToStaticMarkup(
      <Queue>
        <QueueSection>
          <QueueSectionTrigger>
            <QueueSectionLabel count={2} label="待处理" />
          </QueueSectionTrigger>
          <QueueSectionContent>
            <QueueList aria-label="待处理">
              <QueueItem statusLabel="排队中">
                <QueueItemIndicator />
                <QueueItemContent>Render a preview</QueueItemContent>
                <QueueItemActions>
                  <QueueItemAction aria-label="完成预览" />
                </QueueItemActions>
              </QueueItem>
              <QueueItem completed statusLabel="已完成">
                <QueueItemIndicator />
                <QueueItemContent>Import the survey</QueueItemContent>
                <QueueItemFile>roads.gpkg</QueueItemFile>
              </QueueItem>
            </QueueList>
          </QueueSectionContent>
        </QueueSection>
      </Queue>,
    )

    expect(html).toMatch(/<ul\b[^>]*aria-label="待处理"[^>]*role="list"/)
    expect(html.match(/<li\b/g)).toHaveLength(2)
    expect(html.indexOf("Render a preview")).toBeLessThan(html.indexOf("Import the survey"))
    expect(html).toContain("排队中")
    expect(html).toContain("已完成")
    const action = html.match(/<button\b[^>]*aria-label="完成预览"[^>]*>/)?.[0]
    expect(action).toContain('type="button"')
    expect(html).toContain("roads.gpkg")
  })

  it("honors the section's controlled closed state", () => {
    const html = renderToStaticMarkup(
      <Queue>
        <QueueSection open={false}>
          <QueueSectionTrigger>
            <QueueSectionLabel count={0} label="Completed" />
          </QueueSectionTrigger>
          <QueueSectionContent>No completed jobs.</QueueSectionContent>
        </QueueSection>
      </Queue>,
    )

    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain(">Completed<")
    expect(html).toContain(">0<")
    expect(html).not.toContain("No completed jobs.")
  })

  it("uses the section name when conditional label content renders nothing", () => {
    const showDetails = false
    const html = renderToStaticMarkup(
      <QueueSection>
        <QueueSectionTrigger>
          <QueueSectionLabel count={2} label="Pending">
            {showDetails && <strong>Waiting for validation</strong>}
          </QueueSectionLabel>
        </QueueSectionTrigger>
      </QueueSection>,
    )

    expect(html).toMatch(/<button\b[^>]*>[\s\S]*>Pending<[\s\S]*<\/button>/)
    expect(html).toContain(">2<")
  })

  it("lets a state-based class override the default list height", () => {
    const html = renderToStaticMarkup(
      <QueueList className={(state) => (state.scrolling ? undefined : "max-h-64")}>
        <QueueItem>Render the map</QueueItem>
      </QueueList>,
    )

    const scrollArea = html.match(/<div\b[^>]*data-slot="queue-list"[^>]*>/)?.[0]
    expect(scrollArea).toContain("max-h-64")
    expect(scrollArea).not.toContain("max-h-40")
  })
})
