import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import {
  parseStackTrace,
  StackTrace,
  StackTraceActions,
  StackTraceContent,
  StackTraceCopyButton,
  StackTraceError,
  StackTraceErrorMessage,
  StackTraceErrorType,
  StackTraceExpandButton,
  StackTraceFrames,
  StackTraceHeader,
} from "./stack-trace"

const sample = `TypeError: Cannot read properties of undefined (reading 'name')
    at renderHeader (src/components/Header.tsx:18:24)
    at mountIndeterminateComponent (node_modules/react-dom/cjs/react-dom.development.js:17811:13)`

it("parses error headers and distinguishes internal frames", () => {
  const parsed = parseStackTrace(sample)
  expect(parsed.errorType).toBe("TypeError")
  expect(parsed.frames).toHaveLength(2)
  expect(parsed.frames[0]?.isInternal).toBe(false)
  expect(parsed.frames[1]?.isInternal).toBe(true)
})

it("renders stack trace header and frames when open", () => {
  const html = renderToStaticMarkup(
    <StackTrace defaultOpen trace={sample}>
      <StackTraceHeader>
        <StackTraceError>
          <StackTraceErrorType />
          <StackTraceErrorMessage />
        </StackTraceError>
        <StackTraceActions>
          <StackTraceCopyButton />
          <StackTraceExpandButton />
        </StackTraceActions>
      </StackTraceHeader>
      <StackTraceContent>
        <StackTraceFrames />
      </StackTraceContent>
    </StackTrace>,
  )

  expect(html).toContain('data-slot="stack-trace"')
  expect(html).toContain("TypeError")
  expect(html).toContain("src/components/Header.tsx:18:24")
})

it("avoids nesting interactive button elements inside the collapsible header", () => {
  const html = renderToStaticMarkup(
    <StackTrace defaultOpen trace={sample}>
      <StackTraceHeader>
        <StackTraceError>
          <StackTraceErrorType />
          <StackTraceErrorMessage />
        </StackTraceError>
        <StackTraceActions>
          <StackTraceCopyButton />
          <StackTraceExpandButton />
        </StackTraceActions>
      </StackTraceHeader>
      <StackTraceContent>
        <StackTraceFrames />
      </StackTraceContent>
    </StackTrace>,
  )

  expect(html).toMatch(/<div\b[^>]*data-slot="stack-trace-header"/)
  expect(html).toMatch(/<button\b[^>]*data-slot="stack-trace-error"/)
  expect(html).toMatch(/<button\b[^>]*data-slot="stack-trace-copy-button"/)

  let depth = 0
  let maxDepth = 0
  for (const match of html.matchAll(/<(\/?)button\b/g)) {
    if (match[1] === "/") depth -= 1
    else {
      depth += 1
      if (depth > maxDepth) maxDepth = depth
    }
  }
  expect(maxDepth).toBe(1)
})
