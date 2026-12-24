import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { AiConversationOverviewDemo } from "../../packages/docs/src/showcases/AiConversationShowcase"
import { Checkbox } from "../../registry/ui/checkbox"
import { NativeSelect, NativeSelectOption } from "../../registry/ui/native-select"
import { Switch } from "../../registry/ui/switch"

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

it("identifies display-only checkboxes and keeps controlled checkboxes editable", () => {
  const html = renderToStaticMarkup(
    <>
      <Checkbox readOnly defaultChecked aria-label="Accepted" />
      <Checkbox aria-label="Notifications" checked onCheckedChange={() => {}} />
    </>,
  )
  const boxes = html.match(/<[^>]+role="checkbox"[^>]*>/g) ?? []
  expect(boxes).toHaveLength(2)
  expect(boxes[0]).toContain('aria-label="Accepted"')
  expect(boxes[0]).toContain('aria-readonly="true"')
  expect(boxes[1]).toContain('aria-label="Notifications"')
  expect(boxes[1]).not.toContain("aria-readonly")
})

it.each(["zh-CN", "en"] as const)(
  "keeps enough messages to scroll away from the latest reply in %s",
  (locale) => {
    const html = renderToStaticMarkup(<AiConversationOverviewDemo locale={locale} />)
    expect(html.match(/<p\b/g)?.length).toBeGreaterThanOrEqual(8)
  },
)
