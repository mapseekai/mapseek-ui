import type { ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { ModelSelector, type ModelSelectorOption } from "./model-selector"

const { captureOnSelect } = vi.hoisted(() => ({
  captureOnSelect: vi.fn<(value: string, onSelect: (value: string) => void) => void>(),
}))

vi.mock(import("@/registry/ui/dialog"), async (importOriginal) => {
  const dialog = await importOriginal()
  return {
    ...dialog,
    DialogContent: ({ children }: ComponentProps<typeof dialog.DialogContent>) => (
      <div>{children}</div>
    ),
  }
})

vi.mock(import("@/registry/ui/command"), async (importOriginal) => {
  const command = await importOriginal()
  return {
    ...command,
    CommandItem: (props: ComponentProps<typeof command.CommandItem>) => {
      if (props.value && props.onSelect) captureOnSelect(props.value, props.onSelect)
      return <command.CommandItem {...props} />
    },
  }
})

const MODELS: readonly ModelSelectorOption[] = [
  { id: "fast", name: "Atlas Fast", provider: "Mapseek", logo: <span>Atlas icon</span> },
  { id: "vision", name: "Raster Vision", description: "Raster image analysis" },
  { id: "retired", name: "Retired model", disabled: true },
]

describe(ModelSelector, () => {
  it("names the selected model and keeps the search and selection labels localizable", () => {
    const html = renderToStaticMarkup(
      <ModelSelector
        labels={{ title: "选择模型", search: "搜索模型", selected: "已选中" }}
        models={MODELS}
        onValueChange={vi.fn()}
        value="fast"
      />,
    )

    expect(html).toContain('aria-label="选择模型: Atlas Fast"')
    expect(html).toContain('placeholder="搜索模型"')
    expect(html).toContain('role="combobox"')
    expect(html).toContain(">已选中</span>")
    expect(html).toContain(">Atlas icon</span>")
    expect(html).toContain('aria-disabled="true"')
  })

  it("reports a model ID and leaves the selected value under caller control", () => {
    captureOnSelect.mockClear()
    const onValueChange = vi.fn<(id: string) => void>()
    const selector = <ModelSelector models={MODELS} onValueChange={onValueChange} value="fast" />
    renderToStaticMarkup(selector)

    const vision = captureOnSelect.mock.calls.find(([value]) => value === JSON.stringify("vision"))
    expect(vision).toBeDefined()
    vision?.[1](vision[0])

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("vision")
    expect(renderToStaticMarkup(selector)).toContain('aria-label="Choose a model: Atlas Fast"')
  })

  it("shows the placeholder when a model disappears from the available choices", () => {
    const html = renderToStaticMarkup(
      <ModelSelector
        labels={{ placeholder: "Pick a replacement" }}
        models={MODELS}
        onValueChange={vi.fn()}
        value="missing"
      />,
    )

    expect(html).toContain('aria-label="Pick a replacement"')
    expect(html).not.toContain(">Selected</span>")
  })
})
