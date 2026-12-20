import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"

import { LayerStyleEditor } from "./LayerStyleEditor"
import type { LayerStyleEditorTab } from "./types"

const tabs: LayerStyleEditorTab[] = [
  {
    id: "style",
    label: "Style",
    sections: [{ id: "paint", title: "Paint", children: <p>Style controls</p> }],
  },
  {
    id: "json",
    label: "JSON",
    keepMounted: true,
    sections: [{ id: "source", title: "Source", children: <p>JSON draft editor</p> }],
  },
]

it("only mounts the initially selected tab's contents during server rendering", () => {
  const defaultMarkup = renderToStaticMarkup(<LayerStyleEditor title="Layer editor" tabs={tabs} />)
  expect(defaultMarkup).toContain("Style controls")
  expect(defaultMarkup).not.toContain("JSON draft editor")

  const jsonFirstMarkup = renderToStaticMarkup(
    <LayerStyleEditor title="Layer editor" tabs={tabs} defaultTabId="json" />,
  )
  expect(jsonFirstMarkup).toContain("JSON draft editor")
  expect(jsonFirstMarkup).not.toContain("Style controls")
})
