import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { MessageResponse } from "./markdown"

it("renders CJK emphasis and incremental Markdown independently of a chat provider", () => {
  const html = renderToStaticMarkup(
    <MessageResponse mode="static">{"查看**图层**详情"}</MessageResponse>,
  )
  expect(html).toContain('data-streamdown="strong">图层')
  const partial = renderToStaticMarkup(
    <MessageResponse mode="streaming">{"**Results"}</MessageResponse>,
  )
  expect(partial).toContain("Results")
})
