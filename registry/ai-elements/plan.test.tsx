import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import {
  Plan,
  PlanAction,
  PlanContent,
  PlanDescription,
  PlanFooter,
  PlanHeader,
  PlanTitle,
  PlanTrigger,
} from "./plan"

describe("Plan", () => {
  it("renders a named disclosure button connected to its expanded content", () => {
    const html = renderToStaticMarkup(
      <Plan defaultOpen>
        <PlanHeader>
          <PlanTitle>Road survey</PlanTitle>
          <PlanAction>
            <PlanTrigger aria-label="展开或收起计划" />
          </PlanAction>
        </PlanHeader>
        <PlanContent>
          <p>Check the road IDs.</p>
        </PlanContent>
      </Plan>,
    )

    expect(html).toMatch(/<button\b[^>]*aria-expanded="true"/)
    expect(html).toContain('aria-label="展开或收起计划"')
    const panelId = html.match(/aria-controls="([^"]+)"/)?.[1]
    expect(panelId).toBeTruthy()
    expect(html).toContain(`id="${panelId}"`)
    expect(html).toContain("Check the road IDs.")
  })

  it("honors the controlled closed state and keeps footer actions available", () => {
    const html = renderToStaticMarkup(
      <Plan defaultOpen open={false}>
        <PlanTrigger>Read plan</PlanTrigger>
        <PlanContent>Unopened details</PlanContent>
        <PlanFooter>
          <button type="button">Retry</button>
        </PlanFooter>
      </Plan>,
    )

    expect(html).toContain('aria-expanded="false"')
    expect(html).not.toContain("Unopened details")
    expect(html).toContain("Retry")
  })

  it("names the icon button when a conditional trigger label renders nothing", () => {
    const showLabel = false
    const html = renderToStaticMarkup(
      <Plan>
        <PlanTrigger>{showLabel && "Read plan"}</PlanTrigger>
      </Plan>,
    )

    expect(html).toMatch(/<button\b[^>]*>[\s\S]*>Toggle plan<[\s\S]*<\/button>/)
  })

  it("uses the visible label supplied by a replacement button", () => {
    const html = renderToStaticMarkup(
      <Plan>
        <PlanTrigger render={<button type="button">Open export plan</button>} />
      </Plan>,
    )

    expect(html).toMatch(/<button\b[^>]*>Open export plan<\/button>/)
    expect(html).not.toContain('aria-label="Toggle plan"')
  })

  it("marks streaming plans as busy and preserves rich text next to animated strings", () => {
    const html = renderToStaticMarkup(
      <Plan isStreaming>
        <PlanHeader>
          <PlanTitle>正在生成</PlanTitle>
          <PlanDescription>
            <strong>道路普查</strong>
          </PlanDescription>
        </PlanHeader>
      </Plan>,
    )

    expect(html).toContain('aria-busy="true"')
    expect(html).toMatch(/data-slot="shimmer"[^>]*>正在生成<\/span>/)
    expect(html).toContain("<strong>道路普查</strong>")
  })
})
