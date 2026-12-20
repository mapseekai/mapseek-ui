import { renderToString } from "react-dom/server"
import { expect, it, vi } from "vitest"
import { LazyMessageResponse } from "./lazy-markdown"

const load = vi.hoisted(() => vi.fn())
vi.mock("./markdown", () => {
  load()
  throw new Error("Markdown chunk unavailable")
})

it("renders escaped text for hydration without loading the Markdown parser on the server", () => {
  const html = renderToString(
    <LazyMessageResponse className="reply">{"<b>draft</b>\n**partial"}</LazyMessageResponse>,
  )
  expect(load).not.toHaveBeenCalled()
  expect(html).toContain('data-slot="message-response"')
  expect(html).toContain("reply")
  expect(html).toContain("&lt;b&gt;draft&lt;/b&gt;")
  expect(html).toContain("**partial")
})

it.each([
  "- one\n- two\n- three",
  "1. first\r\n2. second",
  "| Name | Size |\n| --- | --- |\n| A | 1 |",
  "Summary\n\n- one\n- two\n\nA | B\n--- | ---\n1 | 2",
])("leaves fallback sizing to the caller for %s", (source) => {
  const html = renderToString(
    <LazyMessageResponse className="min-h-32" tableMaxHeight={64}>
      {source}
    </LazyMessageResponse>,
  )
  expect(html).toContain("min-h-32")
  expect(html).not.toContain("min-height:")
  expect(html).toContain(source)
  expect(load).not.toHaveBeenCalled()
})
