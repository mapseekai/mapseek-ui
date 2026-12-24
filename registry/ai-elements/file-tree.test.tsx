import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { FileTree, FileTreeFile, FileTreeFolder } from "./file-tree"

it("renders expanded folders and marks the selected file", () => {
  const html = renderToStaticMarkup(
    <FileTree defaultExpanded={new Set(["src"])} selectedPath="src/app.tsx">
      <FileTreeFolder name="src" path="src">
        <FileTreeFile name="app.tsx" path="src/app.tsx" />
      </FileTreeFolder>
      <FileTreeFile name="README.md" path="README.md" />
    </FileTree>,
  )

  expect(html).toContain('data-slot="file-tree"')
  expect(html).toContain('role="tree"')
  expect(html).toContain('aria-selected="true"')
  expect(html).toContain("app.tsx")
  expect(html).toContain("README.md")
})
