import type { ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, expectTypeOf, it } from "vitest"
import { AlertDialogAction } from "./alert-dialog"
import { Button } from "./button"
import { Checkbox } from "./checkbox"
import { DialogContent, DialogHeader } from "./dialog"
import { IconButton } from "./icon-button"
import { Input } from "./input"
import { InputGroup, InputGroupInput } from "./input-group"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"

describe("design-system variants", () => {
  it("merges state-dependent button classes with the selected variant", () => {
    const stateClass = ({ disabled }: { disabled: boolean }) =>
      disabled ? "disabled-item" : "active-item"
    const button = renderToStaticMarkup(<Button disabled selected className={stateClass} />)
    const action = renderToStaticMarkup(<AlertDialogAction disabled className={stateClass} />)
    const icon = renderToStaticMarkup(
      <IconButton variant="outline" label="Edit" className={stateClass} />,
    )
    expect(button).toContain("disabled-item")
    expect(action).toContain("disabled-item")
    expect(button).toContain("bg-selection-bg")
    expect(icon).toContain("active-item")
    expect(icon).toContain("border-border")
  })

  it("keeps selection distinct from the neutral state and preserves accessible state", () => {
    const selected = renderToStaticMarkup(
      <Button variant="menu" size="menu" selected aria-pressed>
        Selected
      </Button>,
    )
    const neutral = renderToStaticMarkup(
      <Button variant="menu" size="menu" aria-pressed={false}>
        Neutral
      </Button>,
    )

    expect(selected).toContain('aria-pressed="true"')
    expect(selected).toContain("bg-selection-bg")
    expect(selected).toContain("hover:bg-selection-bg")
    expect(selected).toContain("data-[selected=true]:border-s-primary")
    expect(neutral).toContain('aria-pressed="false"')
    expect(neutral).not.toContain('data-selected="true"')
    expect(neutral).not.toContain("bg-selection-bg")
  })

  it("keeps card selection on its preview surface instead of the menu surface", () => {
    const html = renderToStaticMarkup(
      <Button variant="card" size="card" selected aria-pressed>
        Resource
      </Button>,
    )
    expect(html).toContain("bg-primary/5")
    expect(html).toContain("hover:border-primary")
    expect(html).not.toContain("bg-selection-bg")
  })

  it("reserves category action space after applying the regular control size", () => {
    const html = renderToStaticMarkup(
      <Button variant="category" size="default">
        Category
      </Button>,
    )
    expect(html).toContain("pe-16")
    expect(html).toContain("h-8")
  })

  it("keeps tile sizing and solid selection when composed inside a toggle group", () => {
    const html = renderToStaticMarkup(
      <ToggleGroup size="tile" value={["vector"]}>
        <ToggleGroupItem value="vector" selection="solid">
          Vector
        </ToggleGroupItem>
      </ToggleGroup>,
    )
    expect(html).toContain("h-14")
    expect(html).toContain("py-1.5")
    expect(html).toContain("aria-pressed:bg-primary")
    expect(html).toContain('aria-pressed="true"')
  })

  it("exposes selection styling on toggle items", () => {
    expectTypeOf<ComponentProps<typeof ToggleGroupItem>>().toHaveProperty("selection")
    expectTypeOf<ComponentProps<typeof ToggleGroup>>().not.toHaveProperty("selection")
  })

  it("reveals a focused control even without a generic parent group", () => {
    const html = renderToStaticMarkup(
      <div className="group/stop">
        <Button variant="dismiss" reveal aria-label="Remove stop" />
        <Checkbox reveal aria-label="Select stop" />
      </div>,
    )

    expect(html.match(/focus-visible:opacity-100/g)).toHaveLength(2)
  })

  it("leaves compound panel header padding to the header variant", () => {
    const compound = DialogContent({
      variant: "panel",
      children: <DialogHeader variant="padded" />,
    })
    const legacy = DialogContent({ variant: "panel", title: "Resources" })

    expect(compound.props.children[1].props.className).not.toContain("[data-slot=dialog-header]")
    expect(renderToStaticMarkup(<DialogHeader variant="padded" />)).toContain("px-6 py-4")
    expect(legacy.props.children[1].props.children[0].props.className).toContain("px-4 py-4")
  })

  it("consumes input appearance props instead of leaking them to the DOM", () => {
    const html = renderToStaticMarkup(
      <InputGroup>
        <InputGroupInput numeric controlSize="sm" leadingIcon aria-label="Coordinate" />
      </InputGroup>,
    )
    expect(html).toContain("tabular-nums")
    expect(html).toContain("ps-8")
    expect(html).toContain("h-7")
    expect(html).not.toMatch(/\s(?:numeric|controlSize|leadingIcon)=/)
    const plain = renderToStaticMarkup(<Input aria-label="Name" />)
    expect(plain).not.toContain("tabular-nums")
  })
})
