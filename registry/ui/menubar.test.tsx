import { expect, it } from "vitest"
import { MenubarContent, MenubarSubContent } from "./menubar"

it.each([MenubarContent, MenubarSubContent])(
  "forwards stateful shadow overrides from %s",
  (Content) => {
    const { className } = Content({
      className: (state) => (state.open ? "shadow-none" : "opacity-0"),
    }).props
    expect(className({ open: true })).toContain("shadow-none")
    expect(className({ open: false })).toContain("opacity-0")
    if (Content === MenubarContent) expect(className({ open: true })).toContain("min-w-40")
  },
)

it("preserves static overrides of the menu width", () => {
  expect(MenubarContent({ className: "min-w-52" }).props.className).toBe("min-w-52")
})
