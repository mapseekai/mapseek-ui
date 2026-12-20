import type { ChangeEvent, ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { Question, type QuestionOption } from "./question"

const observeForm = vi.hoisted(() => vi.fn<(props: ComponentProps<"form">) => void>())
const observeInput = vi.hoisted(() => vi.fn<(props: ComponentProps<"input">) => void>())

vi.mock("react/jsx-dev-runtime", async (importOriginal) => {
  const runtime = await importOriginal<typeof import("react/jsx-dev-runtime")>()
  const jsxDEV: typeof runtime.jsxDEV = (type, props, ...args) => {
    if (type === "form") observeForm(props as ComponentProps<"form">)
    if (type === "input") observeInput(props as ComponentProps<"input">)
    return runtime.jsxDEV(type, props, ...args)
  }
  return { ...runtime, jsxDEV }
})

const OPTIONS: readonly QuestionOption[] = [
  { value: "roads", label: "Roads" },
  { value: "parks", label: "Parks" },
  { value: "buildings", label: "Buildings", disabled: true },
]

beforeEach(() => {
  observeForm.mockClear()
  observeInput.mockClear()
})

function submitForm() {
  const event = new Event("submit", { cancelable: true })
  const submit = observeForm.mock.lastCall?.[0].onSubmit
  if (!submit) throw new Error("Question did not render a submit handler.")
  submit(event as unknown as Parameters<typeof submit>[0])
  expect(event.defaultPrevented).toBe(true)
}

describe("Question", () => {
  it("renders single choice as a native radio group with one selected option", () => {
    const html = renderToStaticMarkup(
      <Question
        defaultValue={{ selectedValues: ["roads", "parks"], text: "" }}
        onSubmit={vi.fn()}
        options={OPTIONS}
        prompt="Choose a layer"
      />,
    )

    expect(html).toContain("Choose a layer</legend>")
    expect(html.match(/type="radio"/g)).toHaveLength(3)
    expect(html.match(/ checked=""/g)).toHaveLength(1)
    expect(new Set(observeInput.mock.calls.map(([input]) => input.name)).size).toBe(1)
  })

  it("keeps the controlled draft while submitting only available choices", () => {
    const onValueChange = vi.fn()
    const onSubmit = vi.fn()
    renderToStaticMarkup(
      <Question
        onSubmit={onSubmit}
        onValueChange={onValueChange}
        options={OPTIONS}
        prompt="Choose layers"
        selectionMode="multiple"
        textInput={{ label: "Notes" }}
        value={{
          selectedValues: ["roads", "buildings", "missing"],
          text: "Use the current extent",
        }}
      />,
    )

    const [roads, parks, buildings] = observeInput.mock.calls.map(([input]) => input)
    const selectPark = parks?.onChange
    const clearRoad = roads?.onChange
    expect(parks.type).toBe("checkbox")
    expect(buildings.disabled).toBe(true)
    expect(buildings.checked).toBe(false)
    expect(selectPark).toBeTypeOf("function")
    expect(clearRoad).toBeTypeOf("function")

    selectPark?.({ currentTarget: { checked: true } } as ChangeEvent<HTMLInputElement>)
    clearRoad?.({ currentTarget: { checked: false } } as ChangeEvent<HTMLInputElement>)

    expect(onValueChange.mock.calls).toEqual([
      [
        {
          selectedValues: ["roads", "buildings", "missing", "parks"],
          text: "Use the current extent",
        },
      ],
      [{ selectedValues: ["buildings", "missing"], text: "Use the current extent" }],
    ])

    submitForm()
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      selectedValues: ["roads"],
      text: "Use the current extent",
    })
  })

  it("preserves block content in the server-rendered description and error", () => {
    const html = renderToStaticMarkup(
      <Question
        description={
          <ul>
            <li>Choose a road layer</li>
          </ul>
        }
        error={<div>The selected layer is read-only</div>}
        onSubmit={vi.fn()}
        prompt="Choose a layer"
      />,
    )

    expect(html).toContain("><ul><li>Choose a road layer</li></ul></div>")
    expect(html).toMatch(/<div[^>]*role="alert"><div>The selected layer is read-only<\/div><\/div>/)
  })

  it("submits trimmed free text and refuses blank or pending answers", () => {
    const onSubmit = vi.fn()
    const props = { prompt: "How should the map look?", textInput: { label: "Details" }, onSubmit }

    renderToStaticMarkup(<Question {...props} value={{ selectedValues: [], text: "   " }} />)
    submitForm()
    expect(onSubmit).not.toHaveBeenCalled()

    const value = { selectedValues: ["missing"], text: "  Use a muted basemap  " }
    const pending = renderToStaticMarkup(
      <Question {...props} pending pendingLabel="正在提交" value={value} />,
    )
    expect(pending).toContain('aria-busy="true"')
    expect(pending).toContain('role="status">正在提交')
    expect(pending).toContain(">  Use a muted basemap  </textarea>")
    submitForm()
    expect(onSubmit).not.toHaveBeenCalled()

    const failed = renderToStaticMarkup(<Question {...props} error="Try again" value={value} />)
    expect(failed).toContain('role="alert">Try again')
    expect(failed).toContain(">  Use a muted basemap  </textarea>")
    submitForm()
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith({ selectedValues: [], text: "Use a muted basemap" })
  })
})
