import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResult,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
} from "./chain-of-thought"

it("renders chain of thought steps and search results when open", () => {
  const html = renderToStaticMarkup(
    <ChainOfThought defaultOpen>
      <ChainOfThoughtHeader>Thinking</ChainOfThoughtHeader>
      <ChainOfThoughtContent>
        <ChainOfThoughtStep description="Checking docs" label="Search sources" status="complete">
          <ChainOfThoughtSearchResults>
            <ChainOfThoughtSearchResult>ui.shadcn.com</ChainOfThoughtSearchResult>
          </ChainOfThoughtSearchResults>
        </ChainOfThoughtStep>
      </ChainOfThoughtContent>
    </ChainOfThought>,
  )

  expect(html).toContain('data-slot="chain-of-thought"')
  expect(html).toContain('data-slot="chain-of-thought-header"')
  expect(html).toContain('data-slot="chain-of-thought-step"')
  expect(html).toContain("Search sources")
  expect(html).toContain("ui.shadcn.com")
})
