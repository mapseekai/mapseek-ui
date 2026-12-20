import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  Artifact,
  ArtifactAction,
  ArtifactActions,
  ArtifactClose,
  ArtifactContent,
  ArtifactDescription,
  ArtifactHeader,
  ArtifactTitle,
} from "./artifact"

describe(Artifact, () => {
  it("renders caller content in a named panel with labeled actions", () => {
    const html = renderToStaticMarkup(
      <Artifact aria-labelledby="artifact-test-title">
        <ArtifactHeader>
          <div>
            <ArtifactTitle id="artifact-test-title">Survey points</ArtifactTitle>
            <ArtifactDescription>1 feature</ArtifactDescription>
          </div>
          <ArtifactActions>
            <ArtifactAction aria-pressed="true" label="显示 GeoJSON">
              <span aria-hidden>JSON</span>
            </ArtifactAction>
            <ArtifactClose label="关闭产物" />
          </ArtifactActions>
        </ArtifactHeader>
        <ArtifactContent>
          <pre>{"<caller-rendered-result>"}</pre>
        </ArtifactContent>
      </Artifact>,
    )

    expect(html).toMatch(/<section\b[^>]*aria-labelledby="artifact-test-title"/)
    expect(html).toMatch(/<h2\b[^>]*id="artifact-test-title"[^>]*>Survey points<\/h2>/)
    expect(html).toContain(">1 feature</p>")
    expect(html).toContain('aria-pressed="true"')
    expect(html).toMatch(/<button\b[^>]*type="button"[^>]*aria-label="显示 GeoJSON"/)
    expect(html).toMatch(/<button\b[^>]*type="button"[^>]*aria-label="关闭产物"/)
    expect(html).toContain("<pre>&lt;caller-rendered-result&gt;</pre>")
  })
})
