import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import {
  Terminal,
  TerminalActions,
  TerminalClearButton,
  TerminalContent,
  TerminalCopyButton,
  TerminalHeader,
  TerminalStatus,
  TerminalTitle,
} from "./terminal"

it("parses ANSI color codes into semantic classes without raw colors", () => {
  const html = renderToStaticMarkup(
    <Terminal isStreaming onClear={() => {}} output={"\u001B[32m✓\u001B[0m Compiled successfully"}>
      <TerminalHeader>
        <TerminalTitle>pnpm build</TerminalTitle>
        <TerminalActions>
          <TerminalStatus />
          <TerminalCopyButton />
          <TerminalClearButton />
        </TerminalActions>
      </TerminalHeader>
      <TerminalContent />
    </Terminal>,
  )

  expect(html).toContain('data-slot="terminal"')
  expect(html).toContain("text-primary")
  expect(html).toContain("Compiled successfully")
  expect(html).toContain("Running...")
  expect(html).not.toContain("\u001B[32m")
})
