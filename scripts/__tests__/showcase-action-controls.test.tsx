import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { ButtonGroupOverviewDemo } from "../../packages/docs/src/showcases/ButtonGroupShowcase"
import { CardOverviewDemo } from "../../packages/docs/src/showcases/CardShowcase"
import { EmptyOverviewDemo } from "../../packages/docs/src/showcases/EmptyShowcase"
import { ItemOverviewDemo } from "../../packages/docs/src/showcases/ItemShowcase"

it.each([
  { locale: "en", goBack: "Go Back", moreOptions: "More Options" },
  { locale: "zh-CN", goBack: "返回", moreOptions: "更多操作" },
] as const)(
  "gives icon-only button-group actions accessible names in $locale",
  ({ locale, goBack, moreOptions }) => {
    const html = renderToStaticMarkup(<ButtonGroupOverviewDemo locale={locale} />)

    expect(html).toContain(`aria-label="${goBack}"`)
    expect(html).toContain(`aria-label="${moreOptions}"`)
    expect(html).toContain('aria-haspopup="menu"')
  },
)

it("associates card form labels with controls and renders empty state actions", () => {
  const html = renderToStaticMarkup(
    <>
      <CardOverviewDemo locale="en" />
      <EmptyOverviewDemo locale="en" />
    </>,
  )

  expect(html).toContain('for="card-demo-email"')
  expect(html).toContain('id="card-demo-email"')
  expect(html).toContain('for="card-demo-password"')
  expect(html).toContain('id="card-demo-password"')
  expect(html).toContain("Create Project")
  expect(html).toContain("Import Project")
})

it("renders interactive and linked item demos with clear semantics", () => {
  const html = renderToStaticMarkup(<ItemOverviewDemo locale="en" />)

  expect(html).toContain("Basic Item")
  expect(html).toMatch(/<button\b[^>]*>Action<\/button>/)
  expect(html).toMatch(/<a\b[^>]*href="#verified"[^>]*>/)
  expect(html).toContain("Your profile has been verified.")
})
