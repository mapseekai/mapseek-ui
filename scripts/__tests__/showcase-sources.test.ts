import { resolve } from "node:path"
import ts from "typescript"
import { expect, it } from "vitest"
import {
  showcaseExtras,
  showcaseSources,
} from "../../packages/docs/src/components/ShowcaseDemo/source-catalog.generated"

it("keeps copied demos isolated and lists only additional example dependencies", () => {
  expect(showcaseSources.breadcrumb).not.toContain("AlertDialog")
  expect(showcaseExtras.breadcrumb).toBeUndefined()
  expect(showcaseExtras.attachment).toEqual(["@tabler/icons-react"])
  expect(showcaseExtras["button-group"]).toEqual(["@mapseek/button"])
  expect(showcaseExtras["ai-tool"]).toBeUndefined()
  expect(showcaseExtras["add-field-form"]).toBeUndefined()
  expect(showcaseExtras["style-filter-editor"]).not.toContain("@tabler/icons-react")
  expect(showcaseSources.sonner).toContain("<Toaster")
  expect(showcaseSources["app-top-bar"]).not.toContain("/img/mapseek.png")
  expect(showcaseSources["app-top-bar"]).toContain("data:image/svg+xml")
})

it("compiles copied examples with installed component aliases and no Showcase helper files", () => {
  const root = resolve(import.meta.dirname, "../..")
  const config = ts.readConfigFile(resolve(root, "tsconfig.json"), ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
  const consumerOptions: ts.CompilerOptions = {
    ...options,
    paths: {
      "@/components/ai-elements/*": ["registry/ai-elements/*"],
      "@/components/ui/*": ["registry/ui/*"],
      "@/components/blocks/*": ["registry/blocks/*"],
      "@/lib/*": ["registry/lib/*"],
    },
  }
  const copies = new Map(
    Object.entries(showcaseSources).map(([name, source]) => [
      resolve(root, `fixtures/vite-react-template/src/copied-examples/${name}.tsx`),
      source,
    ]),
  )
  const host = ts.createCompilerHost(options)
  const getSourceFile = host.getSourceFile.bind(host)
  host.getSourceFile = (fileName, languageVersion, onError, shouldCreateNewSourceFile) => {
    const source = copies.get(fileName)
    return source === undefined
      ? getSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile)
      : ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  }
  host.resolveModuleNames = (moduleNames, containingFile) =>
    moduleNames.map(
      (name) =>
        ts.resolveModuleName(
          name,
          containingFile,
          copies.has(containingFile) ? consumerOptions : options,
          ts.sys,
        ).resolvedModule,
    )

  const program = ts.createProgram([...copies.keys()], options, host)
  const errors = ts.getPreEmitDiagnostics(program).map((diagnostic) => ({
    file: diagnostic.file?.fileName.replace(root, ""),
    message: ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
  }))
  expect(errors).toEqual([])
}, 60_000)
