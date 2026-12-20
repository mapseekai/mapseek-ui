import { renderToStaticMarkup } from "react-dom/server"
import { expect, it, vi } from "vitest"
import { ColorInput } from "./ColorInput"

vi.mock("@/components/ui/popover", () => ({
  Popover: "div",
  PopoverTrigger: () => null,
  PopoverContent: ({ className }: { className: string }) => <section className={className} />,
}))

it.each([
  { mode: "input" },
  { mode: "button" },
  { mode: "button-input", layout: "input-swatch" },
] as const)("allows scrolling the picker in $mode mode on short screens", (props) => {
  const html = renderToStaticMarkup(<ColorInput {...props} open />)
  expect(html).toMatch(/<section[^>]+max-h-\(--available-height\)[^>]+overflow-y-auto/)
})

it("leaves overflow to the host for custom pickers and scrolls the null fallback", () => {
  const custom = renderToStaticMarkup(<ColorInput open renderPicker={() => <div />} />)
  const fallback = renderToStaticMarkup(<ColorInput open renderPicker={() => null} />)
  expect(custom).not.toContain("overflow-y-auto")
  expect(fallback).toContain("overflow-y-auto")
})
