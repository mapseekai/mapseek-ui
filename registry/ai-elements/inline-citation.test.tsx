import { type ComponentProps, useState } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import type { Button } from "@/registry/ui/button"
import { InlineCitation, type InlineCitationSource } from "./inline-citation"

const observeNextClick = vi.hoisted(() =>
  vi.fn<(onClick: ComponentProps<typeof Button>["onClick"]) => void>(),
)

vi.mock(import("react"), async (importOriginal) => {
  const react = await importOriginal()
  return { ...react, useState: vi.fn(react.useState) }
})

vi.mock(import("@/registry/ui/button"), async (importOriginal) => {
  const button = await importOriginal()
  return {
    ...button,
    Button: (props: ComponentProps<typeof button.Button>) => {
      if (props["aria-label"] === "Next source") observeNextClick(props.onClick)
      return <button.Button {...props} />
    },
  }
})

vi.mock(import("@/registry/ui/popover"), async (importOriginal) => {
  const popover = await importOriginal()
  return {
    ...popover,
    PopoverContent: ({ children }: ComponentProps<typeof popover.PopoverContent>) => (
      <div>{children}</div>
    ),
  }
})

function createCitationPreview() {
  let selection: unknown

  return {
    render(sources: readonly InlineCitationSource[]) {
      observeNextClick.mockClear()
      vi.mocked(useState).mockImplementationOnce(() => [
        selection,
        (next: unknown) => {
          selection = next
        },
      ])
      return renderToStaticMarkup(<InlineCitation sources={sources} />)
    },
    next() {
      const onClick = observeNextClick.mock.lastCall?.[0]
      if (!onClick) throw new Error("The citation did not render a next button.")
      onClick(new Event("click") as unknown as Parameters<typeof onClick>[0])
    },
  }
}

describe(InlineCitation, () => {
  it("renders an inline button and the first cited source with localized navigation", () => {
    const html = renderToStaticMarkup(
      <InlineCitation
        labels={{
          title: "引用",
          previous: "上一个来源",
          next: "下一个来源",
          openSource: "打开来源",
        }}
        sources={[
          {
            title: "Positions in GeoJSON",
            href: "https://www.rfc-editor.org/rfc/rfc7946#section-3.1.1",
            description: "Longitude comes before latitude.",
            quote: "The order of the elements is longitude and latitude.",
          },
          { title: "Coordinate reference system", href: "https://epsg.io/4326" },
        ]}
      >
        GeoJSON coordinates
      </InlineCitation>,
    )

    expect(html).toContain("GeoJSON coordinates<button")
    expect(html).toContain('type="button"')
    expect(html).toContain(">www.rfc-editor.org</span>")
    expect(html).toContain(">+1</span>")
    expect(html).toContain('aria-label="上一个来源"')
    expect(html).toContain('aria-label="下一个来源"')
    expect(html).toContain("1 / 2")
    expect(html).toContain("<blockquote")
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('href="https://www.rfc-editor.org/rfc/rfc7946#section-3.1.1"')
    expect(html).not.toContain("Coordinate reference system")
  })

  it("keeps the preview readable when the source is not a web URL", () => {
    const html = renderToStaticMarkup(
      <InlineCitation sources={[{ title: "A local note", href: "data:text/plain,example" }]} />,
    )

    expect(html).toContain(">A local note</p>")
    expect(html).not.toContain("href=")
    expect(html).not.toContain("Next source")
  })

  it("preserves the passage when it has no references", () => {
    const html = renderToStaticMarkup(
      <InlineCitation sources={[]}>No references for this passage.</InlineCitation>,
    )

    expect(html).toContain(">No references for this passage.</span>")
    expect(html).not.toContain("<button")
  })

  it("keeps the selected quote when citations with the same URL are reordered", () => {
    const href = "https://example.com/spec"
    const positions = { href, title: "GeoJSON", quote: "Longitude comes before latitude." }
    const rings = { href, title: "GeoJSON", quote: "A linear ring is closed." }
    const bounds = { href, title: "Bounding boxes" }
    const preview = createCitationPreview()

    preview.render([positions, rings, bounds])
    preview.next()
    expect(preview.render([positions, rings, bounds])).toContain(
      ">A linear ring is closed.</blockquote>",
    )

    const reordered = preview.render([{ ...rings }, { ...bounds }, { ...positions }])
    expect(reordered).toContain(">A linear ring is closed.</blockquote>")
    expect(reordered).toContain("1 / 3")
  })

  it("keeps the selected source on insertion and chooses a neighbor on removal", () => {
    const href = "https://example.com/spec"
    const positions = { href, title: "Positions" }
    const bounds = { href, title: "Bounding boxes" }
    const rings = { href, title: "Rings" }
    const glossary = { href: "https://example.com/glossary", title: "Glossary" }
    const preview = createCitationPreview()

    preview.render([positions, rings, glossary])
    preview.next()

    const inserted = preview.render([positions, bounds, rings, glossary])
    expect(inserted).toContain(">Rings</p>")
    expect(inserted).toContain("3 / 4")

    const removed = preview.render([positions, bounds, glossary])
    expect(removed).toContain(">Glossary</p>")
    expect(removed).toContain("3 / 3")

    expect(preview.render([positions, bounds])).toContain(">Bounding boxes</p>")
    expect(preview.render([])).not.toContain("<button")
    expect(preview.render([positions, bounds])).toContain("1 / 2")
  })

  it("keeps a unique URL when its title changes during a reorder", () => {
    const a = { href: "https://example.com/a", title: "First" }
    const b = { href: "https://example.com/b", title: "Second" }
    const preview = createCitationPreview()
    preview.render([a, b])
    preview.next()
    const updated = preview.render([{ ...b, title: "Revised" }, a])
    expect(updated).toContain(">Revised</p>")
    expect(updated).toContain("1 / 2")
  })

  it("does not follow the sole remaining duplicate after the selected quote is removed", () => {
    const a = { href: "https://example.com/a", title: "First" }
    const b = { ...a, title: "Second" }
    const c = { href: "https://example.com/c", title: "Third" }
    const preview = createCitationPreview()
    preview.render([a, b, c])
    preview.next()
    expect(preview.render([a, c])).toContain(">Third</p>")
  })

  it("keeps a cited source with a stable ID when its details change", () => {
    const source = { href: "https://example.com/spec", title: "GeoJSON" }
    const positions = { ...source, id: "positions" }
    const rings = { ...source, id: "rings" }
    const preview = createCitationPreview()

    preview.render([positions, rings])
    preview.next()

    const updated = preview.render([
      { ...rings, title: "Polygon rings", href: "https://example.com/rings" },
      { ...positions },
    ])
    expect(updated).toContain(">Polygon rings</p>")
    expect(updated).toContain('href="https://example.com/rings"')
    expect(updated).toContain("1 / 2")
  })
})
