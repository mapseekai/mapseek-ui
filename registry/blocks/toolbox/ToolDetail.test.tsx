import { IconTools } from "@tabler/icons-react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { ToolDetail, type ToolDetailProps } from "./ToolDetail"

const labels = {
  title: "Tools",
  close: "Close",
  open: "Open",
  search: "Search tools…",
  tabs: { all: "All", favorites: "Favorites", recent: "Recent" },
  quickAccess: "Quick access",
  categories: "Categories",
  toolCount: (count: number) => `${count} tools`,
  empty: "No tools",
  favorite: (tool: string) => `Favorite ${tool}`,
  unfavorite: (tool: string) => `Unfavorite ${tool}`,
  back: "Back to toolbox",
  parameters: "Parameters",
  parametersValid: "Parameters valid",
  completed: "Completed",
  run: (tool: string) => `Run ${tool}`,
}

const props: ToolDetailProps = {
  tool: {
    id: "buffer",
    label: "Buffer",
    description: "Create a buffer",
    group: "Analysis",
    icon: IconTools,
  },
  favored: false,
  completed: false,
  canRun: true,
  renderDetail: () => <div data-testid="custom-params">Custom fields</div>,
  labels,
  onFavoriteChange: vi.fn(),
  onBack: vi.fn(),
  onOpenChange: vi.fn(),
  onRun: vi.fn(),
}

function renderDetail(overrides: Partial<ToolDetailProps> = {}) {
  return renderToStaticMarkup(<ToolDetail {...props} {...overrides} />)
}

describe("ToolDetail", () => {
  it("disables the run action and suppresses the valid status when canRun is false", () => {
    const html = renderDetail({ canRun: false })

    expect(html).toContain('data-testid="custom-params"')
    expect(html).toContain("disabled")
    expect(html).not.toContain("Parameters valid")
  })

  it("shows a polite valid status when parameters are ready to run", () => {
    const html = renderDetail({ canRun: true })

    expect(html).toContain("Parameters valid")
    expect(html).toContain('role="status"')
    expect(html).toContain("Custom fields")
  })

  it("omits the parameters heading when no renderDetail slot is provided", () => {
    const html = renderDetail({ renderDetail: undefined })

    expect(html).not.toContain("Parameters</h3>")
    expect(html).toContain("Parameters valid")
  })

  it("uses aligned header controls and mirrors the back icon in RTL", () => {
    const html = renderDetail()
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"))
    const buttons = [...header.matchAll(/<button[^>]+>/g)].map((match) => match[0])

    expect(buttons).toHaveLength(3)
    expect(buttons[0]).toContain("h-7")
    expect(buttons[0]).not.toContain("h-auto")
    expect(buttons[1]).toContain("size-7")
    expect(buttons[2]).toContain("size-7")
    expect(header).toContain("rtl:rotate-180")
  })
})
