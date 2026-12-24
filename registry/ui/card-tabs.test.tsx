import type { ReactElement } from "react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

import { CardTabs, CardTabsList, CardTabsTrigger } from "./card-tabs"

describe("card tabs", () => {
  it("owns its bordered card surface independently from tabs", () => {
    const root = CardTabs({ defaultValue: "details" }) as ReactElement<{
      "data-slot": string
      className: string
    }>

    expect(root.props["data-slot"]).toBe("card-tabs")
    expect(root.props.className).toContain("border-border")
    expect(root.props.className).toContain("overflow-hidden")
  })

  it("aligns trigger active surface with standard tabs across orientations", () => {
    const list = CardTabsList({}) as ReactElement<{ className: string }>
    const trigger = CardTabsTrigger({ value: "details" }) as ReactElement<{
      className: string
    }>

    expect(list.props.className).toContain("bg-muted")
    expect(list.props.className).toContain("p-[3px]")
    expect(list.props.className).toContain("group-data-[orientation=horizontal]/card-tabs:h-auto")
    expect(list.props.className).toContain("group-data-[orientation=horizontal]/card-tabs:border-b")
    expect(list.props.className).toContain("group-data-[orientation=vertical]/card-tabs:border-e")
    expect(trigger.props.className).toContain("rounded-md")
    expect(trigger.props.className).toContain("data-active:border-primary/35")
    expect(trigger.props.className).toContain("data-active:bg-card")
    expect(trigger.props.className).toContain("data-active:text-primary")
    expect(trigger.props.className).toContain("data-active:shadow-2xs")
    expect(trigger.props.className).toContain("dark:data-active:border-primary/45")
    expect(trigger.props.className).toContain("dark:data-active:bg-selection-bg")
    expect(trigger.props.className).not.toContain("data-active:after:opacity-100")
    expect(trigger.props.className).toContain(
      "group-data-[orientation=horizontal]/card-tabs:h-full",
    )
    expect(trigger.props.className).toContain(
      "group-data-[orientation=vertical]/card-tabs:justify-start",
    )
  })

  it("matches the standard tabs focus ring and transitions", () => {
    const trigger = CardTabsTrigger({ value: "details" }) as ReactElement<{
      className: string
    }>

    expect(trigger.props.className).toContain(
      "transition-[background-color,border-color,color,opacity]",
    )
    expect(trigger.props.className).toContain("focus-visible:border-ring")
    expect(trigger.props.className).toContain("focus-visible:ring-(length:--focus-ring-width)")
    expect(trigger.props.className).toContain("focus-visible:ring-ring/20")
    expect(trigger.props.className).toContain("focus-visible:outline-1")
    expect(trigger.props.className).toContain("focus-visible:z-10")
  })
})
