import type { ReactElement } from "react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))
vi.mock("@/registry/ui/input-group", () => ({
  InputGroup: "fieldset",
  InputGroupAddon: "div",
  InputGroupButton: "button",
  InputGroupInput: "input",
}))

import { ComboboxChips, ComboboxClear, ComboboxEmpty, ComboboxTrigger } from "./combobox"

describe("ComboboxChips surface", () => {
  it("uses the shared input border and surface", () => {
    const chips = ComboboxChips({ children: "Value" }) as ReactElement<{
      className: string
    }>
    const classes = chips.props.className.split(/\s+/)

    expect(classes).toContain("border-input")
    expect(classes).toContain("bg-input-surface")
    expect(classes).not.toContain("border-border")
    expect(classes).not.toContain("bg-background")
  })
})

describe("ComboboxEmpty Base UI compliance", () => {
  it("does not use Radix data-[state=visible] or hidden root classes", () => {
    const empty = ComboboxEmpty({ children: "No results." }) as ReactElement<{
      className: string
    }>
    const classes = empty.props.className.split(/\s+/)

    expect(classes).toContain("flex")
    expect(classes).toContain("empty:hidden")
    expect(classes).not.toContain("hidden")
    expect(classes).not.toContain("data-[state=visible]:flex")
  })
})

describe("Combobox trigger and clear accessible labels", () => {
  it("provides default aria-label for icon-only trigger and clear buttons", () => {
    const trigger = ComboboxTrigger({}) as ReactElement<{ "aria-label"?: string }>
    const clear = ComboboxClear({}) as ReactElement<{ "aria-label"?: string }>

    expect(trigger.props["aria-label"]).toBe("Toggle options")
    expect(clear.props["aria-label"]).toBe("Clear")
  })
})
