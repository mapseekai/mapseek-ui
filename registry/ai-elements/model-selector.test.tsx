import type { ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { ModelSelector, type ModelSelectorOption } from "./model-selector"

const { captureRadioChange } = vi.hoisted(() => ({
  captureRadioChange: vi.fn<(onValueChange: (value: string) => void) => void>(),
}))

vi.mock(import("@/registry/ui/dropdown-menu"), async (importOriginal) => {
  const menu = await importOriginal()
  return {
    ...menu,
    DropdownMenuContent: ({ children }: ComponentProps<typeof menu.DropdownMenuContent>) => (
      <div data-slot="model-selector-content">{children}</div>
    ),
    DropdownMenuRadioGroup: ({
      children,
      onValueChange,
    }: ComponentProps<typeof menu.DropdownMenuRadioGroup>) => {
      if (onValueChange) {
        captureRadioChange((next) => onValueChange(next, {} as never))
      }
      return <div role="radiogroup">{children}</div>
    },
    DropdownMenuGroup: ({ children }: ComponentProps<typeof menu.DropdownMenuGroup>) => (
      <div>{children}</div>
    ),
    DropdownMenuLabel: ({ children }: ComponentProps<typeof menu.DropdownMenuLabel>) => (
      <div>{children}</div>
    ),
    DropdownMenuRadioItem: ({
      children,
      value,
      disabled,
    }: ComponentProps<typeof menu.DropdownMenuRadioItem>) => (
      <div
        role="menuitemradio"
        tabIndex={-1}
        aria-checked={false}
        data-value={value}
        aria-disabled={disabled ? "true" : undefined}
      >
        {children}
      </div>
    ),
    DropdownMenuSeparator: () => <hr />,
  }
})

const MODELS: readonly ModelSelectorOption[] = [
  { id: "gpt-5", name: "GPT-5", provider: "OpenAI", logo: <span>OpenAI icon</span> },
  { id: "claude-sonnet", name: "Claude Sonnet", provider: "Anthropic", description: "Balanced" },
  { id: "retired", name: "Retired model", provider: "Anthropic", disabled: true },
]

describe(ModelSelector, () => {
  it("groups models by provider with separators and localizable trigger label", () => {
    const html = renderToStaticMarkup(
      <ModelSelector
        labels={{ title: "模型" }}
        models={MODELS}
        onValueChange={vi.fn()}
        value="gpt-5"
      />,
    )

    expect(html).toContain('aria-label="模型: GPT-5"')
    expect(html).toContain(">OpenAI</div>")
    expect(html).toContain(">Anthropic</div>")
    expect(html).toContain("<hr/>")
    expect(html).toContain(">OpenAI icon</span>")
    expect(html).toContain('aria-disabled="true"')
  })

  it("reports the selected model ID and leaves the selected value under caller control", () => {
    captureRadioChange.mockClear()
    const onValueChange = vi.fn<(id: string) => void>()
    const selector = <ModelSelector models={MODELS} onValueChange={onValueChange} value="gpt-5" />
    renderToStaticMarkup(selector)

    const changeHandler = captureRadioChange.mock.calls.at(-1)?.[0]
    expect(changeHandler).toBeDefined()
    changeHandler?.("claude-sonnet")

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("claude-sonnet")
    expect(renderToStaticMarkup(selector)).toContain('aria-label="Model: GPT-5"')
  })

  it("shows the placeholder when the current value is not in models", () => {
    const html = renderToStaticMarkup(
      <ModelSelector
        labels={{ placeholder: "Pick a replacement" }}
        models={MODELS}
        onValueChange={vi.fn()}
        value="missing"
      />,
    )

    expect(html).toContain('aria-label="Pick a replacement"')
  })
})
