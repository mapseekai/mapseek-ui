import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { AlertDialogContent, AlertDialogMedia } from "./alert-dialog"
import { BreadcrumbLink, BreadcrumbPage } from "./breadcrumb"
import { ButtonGroup, ButtonGroupText } from "./button-group"
import { ComboboxItem, ComboboxSeparator } from "./combobox"
import { ContextMenuContent, ContextMenuPortal } from "./context-menu"
import { Item, ItemGroup } from "./item"
import {
  MenubarCheckboxItem,
  MenubarItem,
  MenubarLabel,
  MenubarRadioItem,
  MenubarSubTrigger,
} from "./menubar"
import { NavigationMenuTrigger, navigationMenuTriggerStyle } from "./navigation-menu"
import { Radio, RadioGroup, RadioGroupItem } from "./radio-group"
import { ScrollBar } from "./scroll-area"
import { SelectScrollDownButton, SelectScrollUpButton } from "./select"
import {
  SheetBackdrop,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetPortal,
  SheetTrigger,
} from "./sheet"

describe("upstream shadcn component APIs", () => {
  it("sizes alert dialogs and provides a media slot", () => {
    const normal = AlertDialogContent({})
    const compact = AlertDialogContent({ size: "sm" })

    expect(normal.props.children[1].props).toMatchObject({ "data-size": "default" })
    expect(compact.props.children[1].props).toMatchObject({
      "data-size": "sm",
      className: expect.stringContaining("max-w-xs"),
    })
    expect(renderToStaticMarkup(<AlertDialogMedia>Media</AlertDialogMedia>)).toContain(
      'data-slot="alert-dialog-media"',
    )
  })

  it("forwards link props and children to custom breadcrumb links", () => {
    const html = renderToStaticMarkup(
      <>
        <BreadcrumbLink render={<a href="/layers" className="router-link" />}>
          Layers
        </BreadcrumbLink>
        <BreadcrumbPage>Buildings</BreadcrumbPage>
      </>,
    )

    expect(html).toContain('href="/layers"')
    expect(html).toContain('data-slot="breadcrumb-link"')
    expect(html).toContain("router-link")
    expect(html).toContain(">Layers</a>")
    expect(html).toContain('aria-current="page"')
  })

  it("provides a named button group with a composed label", () => {
    const html = renderToStaticMarkup(
      <ButtonGroup aria-label="Data limits">
        <ButtonGroupText render={<label htmlFor="threshold">Threshold</label>} />
        <input id="threshold" type="number" />
      </ButtonGroup>,
    )

    expect(html).toContain('role="group"')
    expect(html).toContain('aria-label="Data limits"')
    expect(html).toContain('data-slot="button-group-text"')
    expect(html).toContain('for="threshold"')
    expect(html).toContain(">Threshold</label>")
  })

  it("renders an accessible combobox separator", () => {
    const html = renderToStaticMarkup(<ComboboxSeparator />)

    expect(html).toContain('role="separator"')
    expect(html).toContain('data-slot="combobox-separator"')
  })

  it("exposes the context menu portal and forwards positioning options", () => {
    const portal = ContextMenuPortal({ keepMounted: true })
    const content = ContextMenuContent({ align: "end", alignOffset: 8, side: "inline-start" })

    expect(portal.props).toMatchObject({ "data-slot": "context-menu-portal", keepMounted: true })
    expect(content.type).toBe(ContextMenuPortal)
    expect(content.props.children.props).toMatchObject({
      align: "end",
      alignOffset: 8,
      side: "inline-start",
      sideOffset: 4,
    })
  })

  it("composes item elements with list semantics and variant metadata", () => {
    const html = renderToStaticMarkup(
      <>
        <ItemGroup>
          <Item variant="muted" size="sm">
            Layer
          </Item>
        </ItemGroup>
        <Item render={<a href="/layers" />}>View layers</Item>
      </>,
    )

    expect(html).toContain('role="list"')
    expect(html).toContain('role="listitem"')
    expect(html).toContain('data-slot="item"')
    expect(html).toContain('data-variant="muted"')
    expect(html).toContain('data-size="sm"')
    expect(html).toContain('href="/layers"')
    expect(html).toContain('data-variant="default"')
    expect(html).toContain('data-size="default"')
  })

  it("adds list semantics to composed items while retaining the rendered element", () => {
    const html = renderToStaticMarkup(
      <ItemGroup>
        <Item render={<a href="/layers" />}>View layers</Item>
        <Item role="link" render={<a href="/layers" />}>
          Link
        </Item>
        <Item render={<li />}>Native item</Item>
        <Item render={<div />}>Generic item</Item>
        <Item role="listitem" render={<div />}>
          Explicit item
        </Item>
      </ItemGroup>,
    )

    expect(html).toMatch(/<div role="listitem"><a [^>]*>View layers<\/a><\/div>/)
    expect(html).toMatch(/<li [^>]*>Native item<\/li>/)
    expect(html).toMatch(/<div [^>]*data-slot="item"[^>]*role="listitem"[^>]*>Generic item<\/div>/)
    expect(html).toMatch(/<div role="listitem"><a [^>]*role="link"[^>]*>Link<\/a><\/div>/)
    expect(html.match(/role="listitem"/g)).toHaveLength(4)
  })

  it("keeps ComboboxItem highlighted with neutral accent and check indicator without persistent selection fill", () => {
    const className = ComboboxItem({ value: "a" }).props.className
    expect(className).toContain("data-highlighted:bg-accent/50")
    expect(className).not.toContain("aria-selected:bg-selection-bg")
  })

  it("forwards inset styling through menubar item wrappers", () => {
    const elements = [
      MenubarCheckboxItem({ inset: true }),
      MenubarItem({ inset: true }),
      MenubarLabel({ inset: true }),
      MenubarRadioItem({ inset: true, value: "option" }),
      MenubarSubTrigger({ inset: true }),
    ]

    for (const element of elements) {
      expect(element.props.inset).toBe(true)
    }
  })

  it("exports the same navigation trigger classes applied to triggers", () => {
    expect(NavigationMenuTrigger({}).props.className).toBe(navigationMenuTriggerStyle())
  })

  it("supports the upstream radio item name and the local radio name", () => {
    expect(RadioGroupItem).toBe(Radio)
    const html = renderToStaticMarkup(
      <RadioGroup defaultValue="enabled">
        <RadioGroupItem value="enabled" />
      </RadioGroup>,
    )

    expect(html).toContain('data-slot="radio-group"')
    expect(html).toContain('data-slot="radio"')
    expect(html).toContain('aria-checked="true"')
  })

  it("marks scrollbar orientation and select scroll controls with stable attributes", () => {
    expect(ScrollBar({}).props["data-orientation"]).toBe("vertical")
    expect(ScrollBar({ orientation: "horizontal" }).props["data-orientation"]).toBe("horizontal")
    expect(SelectScrollUpButton({}).props["data-slot"]).toBe("select-scroll-up-button")
    expect(SelectScrollDownButton({}).props["data-slot"]).toBe("select-scroll-down-button")
  })

  it("provides sheet slots and retains the local backdrop", () => {
    const portal = SheetContent({ side: "left" })
    const [backdrop, popup] = portal.props.children

    expect(portal.type).toBe(SheetPortal)
    expect(SheetPortal({}).props["data-slot"]).toBe("sheet-portal")
    expect(SheetTrigger({}).props["data-slot"]).toBe("sheet-trigger")
    expect(SheetClose({}).props["data-slot"]).toBe("sheet-close")
    expect(SheetBackdrop({}).props["data-slot"]).toBe("sheet-backdrop")
    expect(backdrop.type).toBe(SheetBackdrop)
    expect(popup.props["data-side"]).toBe("left")
    expect(popup.props.children[1].type).toBe(SheetClose)
  })

  it("uses the same logical edge for the close button and its header gutter", () => {
    const popup = SheetContent({}).props.children[1]

    expect(popup.props.children[1].props.className).toContain("inset-e-3")
    expect(SheetHeader({ reserveClose: true }).props.className).toContain("pe-12")
  })

  it.each([
    { hideClose: true },
    { showCloseButton: false },
    { hideClose: true, showCloseButton: true },
  ])("allows either sheet option to suppress the default close button (%j)", (options) => {
    const popup = SheetContent(options).props.children[1]

    expect(popup.props.children[1]).toBe(false)
  })
})
