import { expect, it } from "vitest"
import { Menubar, MenubarContent, MenubarSubContent, MenubarTrigger } from "./menubar"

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

it("uses a clean card surface on the menubar and neutral hover highlight on expanded triggers", () => {
  const bar = Menubar({})
  expect(bar.props.className).toContain("bg-card")
  expect(bar.props.className).toContain("gap-0.5")

  const trigger = MenubarTrigger({})
  expect(trigger.props.className).toContain("aria-expanded:bg-accent/50")
  expect(trigger.props.className).toContain("aria-expanded:text-foreground")
  expect(trigger.props.className).toContain("data-popup-open:bg-accent/50")
  expect(trigger.props.className).toContain("data-popup-open:text-foreground")
  expect(trigger.props.className).not.toContain("aria-expanded:bg-selection-bg")

  const statefulTrigger = MenubarTrigger({
    className: (state) => (state.open ? "tracking-wide" : "tracking-normal"),
  })
  const resolved = (statefulTrigger.props.className as (state: { open: boolean }) => string)({
    open: true,
  })
  expect(resolved).toContain("aria-expanded:bg-accent/50")
  expect(resolved).toContain("tracking-wide")
})
