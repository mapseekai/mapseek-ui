import type { ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import type { Button } from "@/registry/ui/button"
import { Suggestion, Suggestions } from "./suggestion"

type ButtonProps = ComponentProps<typeof Button>
type ButtonClick = NonNullable<ButtonProps["onClick"]>
const observeButton = vi.hoisted(() => vi.fn<(props: ButtonProps) => void>())

vi.mock("@/registry/ui/button", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/registry/ui/button")>()
  return {
    Button(props: ButtonProps) {
      observeButton(props)
      return <actual.Button {...props} />
    },
  }
})

describe("Suggestion", () => {
  it("renders named native buttons in a horizontal scrolling group", () => {
    const html = renderToStaticMarkup(
      <Suggestions aria-label="Suggested prompts">
        <Suggestion suggestion="Show parks" />
        <Suggestion disabled suggestion="Export the road layer" />
      </Suggestions>,
    )

    expect(html).toMatch(/<fieldset[^>]*aria-label="Suggested prompts"/)
    expect(html).toContain("overflow-x-auto")
    expect(html.match(/type="button"/g)).toHaveLength(2)
    expect(html).toContain('disabled=""')
    expect(html).toContain("Show parks</button>")
  })

  it("passes the full suggestion to the click callback when a different label is visible", () => {
    const onClick = vi.fn()
    const html = renderToStaticMarkup(
      <Suggestion onClick={onClick} suggestion="Summarize park areas by district">
        Park areas
      </Suggestion>,
    )

    expect(html).toContain(">Park areas</button>")
    const click = observeButton.mock.lastCall?.[0].onClick
    expect(click).toBeTypeOf("function")
    click?.(new Event("click") as unknown as Parameters<ButtonClick>[0])
    expect(onClick).toHaveBeenCalledExactlyOnceWith("Summarize park areas by district")
  })
})
