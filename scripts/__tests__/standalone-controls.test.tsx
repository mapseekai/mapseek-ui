import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { NativeSelect, NativeSelectOption } from "../../registry/ui/native-select"
import { Switch } from "../../registry/ui/switch"
import { AiConversationOverviewDemo } from "../../showcase/src/showcases/AiConversationShowcase"
import { CheckboxOverviewDemo } from "../../showcase/src/showcases/CheckboxShowcase"

it("gives native options the dark system palette without relying on the showcase shell", () => {
  const html = renderToStaticMarkup(
    <NativeSelect className="w-full">
      <NativeSelectOption value="epsg4326">EPSG:4326</NativeSelectOption>
    </NativeSelect>,
  )
  expect(html).toMatch(/<div[^>]+class="[^"]*w-full/)
  expect(html).toMatch(/<select[^>]+class="[^"]*dark:scheme-dark/)
  expect(html).toMatch(/<option[^>]+class="[^"]*bg-\[Canvas\] text-\[CanvasText\]/)
})

it("identifies display-only switches and keeps the controlled switch editable", () => {
  const html = renderToStaticMarkup(
    <>
      <Switch readOnly defaultChecked aria-label="Online" />
      <Switch aria-label="Offline" onCheckedChange={() => {}} />
    </>,
  )
  const switches = html.match(/<[^>]+role="switch"[^>]*>/g) ?? []
  expect(switches).toHaveLength(2)
  expect(switches[0]).toContain('aria-label="Online"')
  expect(switches[0]).toContain('aria-readonly="true"')
  expect(switches[1]).toContain('aria-label="Offline"')
  expect(switches[1]).not.toContain("aria-readonly")
})

it("marks the three fixed checkbox samples as read-only", () => {
  const html = renderToStaticMarkup(<CheckboxOverviewDemo />)
  const boxes = html.match(/<[^>]+role="checkbox"[^>]*>/g) ?? []
  expect(boxes.filter((box) => box.includes('aria-readonly="true"'))).toHaveLength(3)
  const controlled = html.split('data-demo="checkbox-controlled"')[1]
  expect(controlled).toContain('role="checkbox"')
  expect(controlled).not.toContain("aria-readonly")
})

it.each(["zh-CN", "en"] as const)(
  "keeps enough messages to scroll away from the latest reply in %s",
  (locale) => {
    const html = renderToStaticMarkup(<AiConversationOverviewDemo locale={locale} />)
    expect(html.match(/<p\b/g)?.length).toBeGreaterThanOrEqual(8)
  },
)
