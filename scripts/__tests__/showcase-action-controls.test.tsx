import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { ButtonGroupOverviewDemo } from "../../showcase/src/showcases/ButtonGroupShowcase"
import { CardOverviewDemo } from "../../showcase/src/showcases/CardShowcase"
import { EmptyOverviewDemo } from "../../showcase/src/showcases/EmptyShowcase"
import { ItemOverviewDemo } from "../../showcase/src/showcases/ItemShowcase"

it.each([
  { locale: "en", scaleLabel: "Map scale" },
  { locale: "zh-CN", scaleLabel: "地图比例尺" },
] as const)("gives the map scale an accessible name in $locale", ({ locale, scaleLabel }) => {
  const html = renderToStaticMarkup(<ButtonGroupOverviewDemo locale={locale} />)

  expect(html).toContain(`aria-label="${scaleLabel}"`)
  expect(html).toMatch(/<output\b[^>]*>1:20,000<\/output>/)
})

it("renders export and project feedback as status outputs", () => {
  const html = renderToStaticMarkup(
    <>
      <CardOverviewDemo locale="en" />
      <EmptyOverviewDemo locale="en" />
    </>,
  )

  expect(html).toMatch(/<output\b[^>]*>Includes 12 layers · about 87 MB<\/output>/)
  expect(html).toMatch(/<output\b[^>]*>Create a new project or open an existing one\.<\/output>/)
})

it("connects each item action to its own initially hidden details", () => {
  const html = renderToStaticMarkup(
    <>
      <ItemOverviewDemo locale="en" />
      <ItemOverviewDemo locale="en" />
    </>,
  )
  const openButtons = html.match(/<button\b[^>]*>Open<\/button>/g) ?? []
  const detailsIds = openButtons.map((button) => button.match(/aria-controls="([^"]+)"/)?.[1])
  const details = html.match(/<div\b[^>]*data-slot="item-footer"[^>]*>/g) ?? []

  expect(openButtons).toHaveLength(2)
  expect(detailsIds.every(Boolean)).toBe(true)
  expect(new Set(detailsIds).size).toBe(2)
  expect(details).toHaveLength(2)
  for (const [index, button] of openButtons.entries()) {
    expect(button).toContain('aria-expanded="false"')
    expect(details[index]).toContain(`id="${detailsIds[index]}"`)
    expect(details[index]).toContain('hidden=""')
  }
})
