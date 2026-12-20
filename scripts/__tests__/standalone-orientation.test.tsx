import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { CardTabs, CardTabsList, CardTabsTrigger } from "../../registry/ui/card-tabs"
import { Tabs, TabsList, TabsTrigger } from "../../registry/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "../../registry/ui/toggle-group"

it("passes vertical orientation to the toggle group's keyboard navigation", () => {
  const html = renderToStaticMarkup(
    <ToggleGroup
      orientation="vertical"
      render={(props, state) => <div {...props} data-navigation={state.orientation} />}
    >
      <ToggleGroupItem value="map">Map</ToggleGroupItem>
    </ToggleGroup>,
  )
  expect(html).toContain('data-navigation="vertical"')
})

it("exposes vertical navigation to assistive technology in both tab layouts", () => {
  const html = renderToStaticMarkup(
    <>
      <Tabs orientation="vertical">
        <TabsList>
          <TabsTrigger value="map">Map</TabsTrigger>
        </TabsList>
      </Tabs>
      <CardTabs orientation="vertical">
        <CardTabsList>
          <CardTabsTrigger value="layers">Layers</CardTabsTrigger>
        </CardTabsList>
      </CardTabs>
    </>,
  )
  const lists = html.match(/<[^>]+role="tablist"[^>]*>/g)
  expect(lists).toHaveLength(2)
  for (const list of lists ?? []) expect(list).toContain('aria-orientation="vertical"')
})
