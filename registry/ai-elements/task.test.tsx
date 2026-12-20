import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { Task, TaskContent, TaskItem, TaskItemFile, TaskTrigger } from "./task"

describe("Task", () => {
  it("opens by default and renders resource content under the task status", () => {
    const html = renderToStaticMarkup(
      <Task>
        <TaskTrigger status="completed" statusLabel="已完成" title="导入道路图层" />
        <TaskContent>
          <TaskItem>
            Imported features from <TaskItemFile>roads.gpkg</TaskItemFile>
          </TaskItem>
        </TaskContent>
      </Task>,
    )

    expect(html).toMatch(/<button\b[^>]*aria-expanded="true"/)
    expect(html).toContain("导入道路图层")
    expect(html).toContain("已完成")
    expect(html).not.toContain(">Completed<")
    expect(html).toContain("Imported features from")
    expect(html).toContain("roads.gpkg")
  })

  it("keeps controlled closed details out of the initial markup", () => {
    const html = renderToStaticMarkup(
      <Task open={false}>
        <TaskTrigger status="failed" title="Validate geometry" />
        <TaskContent>Missing geometry details</TaskContent>
      </Task>,
    )

    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain("Validate geometry")
    expect(html).toContain("Failed")
    expect(html).not.toContain("Missing geometry details")
  })

  it("uses the title when conditional trigger content renders nothing", () => {
    const showDetails = false
    const html = renderToStaticMarkup(
      <Task>
        <TaskTrigger title="Read the road layer">
          {showDetails && <strong>Roads</strong>}
        </TaskTrigger>
      </Task>,
    )

    expect(html).toContain("Read the road layer")
  })

  it("lets a replacement button keep its own content and disclosure semantics", () => {
    const html = renderToStaticMarkup(
      <Task>
        <TaskTrigger render={<button type="button">Read the road layer</button>} title="Roads" />
        <TaskContent>Imported survey features.</TaskContent>
      </Task>,
    )

    expect(html.match(/<button\b/g)).toHaveLength(1)
    expect(html).toMatch(/<button\b[^>]*aria-expanded="true"[^>]*>Read the road layer<\/button>/)
  })
})
