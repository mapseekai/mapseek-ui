import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { Subagent, SubagentDetails, SubagentHeader, SubagentResult, SubagentRow } from "./subagent"

it("renders a subagent run with nested tool rows and result", () => {
  const html = renderToStaticMarkup(
    <Subagent status="completed">
      <SubagentHeader status="completed" statusLabel="Completed" title="Research agent" />
      <SubagentDetails>
        <SubagentRow status="completed" title="grep -rn cacheKey scripts">
          scripts/optimize-images.ts:14
        </SubagentRow>
        <SubagentResult>Cache is keyed on commit SHA.</SubagentResult>
      </SubagentDetails>
    </Subagent>,
  )

  expect(html).toContain('data-slot="subagent"')
  expect(html).toContain("Research agent")
  expect(html).toContain("Completed")
  expect(html).toContain("grep -rn cacheKey scripts")
  expect(html).toContain("Cache is keyed on commit SHA.")
})
