import { useEffect, useState } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { AddFieldFormDemo } from "../../packages/docs/src/showcases/AddFieldFormShowcase"
import { AiQueueOverviewDemo } from "../../packages/docs/src/showcases/AiQueueShowcase"
import { AttrInspectorDemo } from "../../packages/docs/src/showcases/AttrInspectorShowcase"
import { JsonViewerOverviewDemo } from "../../packages/docs/src/showcases/JsonViewerShowcase"
import { RasterStylePanelDemo } from "../../packages/docs/src/showcases/RasterStylePanelShowcase"
import { CodeBlock } from "../../registry/ai-elements/code-block"
import { InlineCitation } from "../../registry/ai-elements/inline-citation"
import { LazyMessageResponse } from "../../registry/ai-elements/lazy-markdown"
import { ModelSelector, type ModelSelectorOption } from "../../registry/ai-elements/model-selector"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "../../registry/ai-elements/prompt-input"
import { AttrTableSheet } from "../../registry/blocks/attr-table/attr-table-sheet"
import { useTableSheetState } from "../../registry/blocks/attr-table/use-table-sheet-state"
import { BandStat } from "../../registry/blocks/band-stat/BandStat"
import { JsonEditor } from "../../registry/blocks/json-editor/JsonEditor"
import { ColorInput } from "../../registry/ui/color-input/ColorInput"

import { BranchFixture } from "./branch-hydration.fixture"

function Replies() {
  const [text, setText] = useState("")
  const [visible, setVisible] = useState(true)
  return (
    <>
      <input aria-label="Reply" value={text} onChange={(event) => setText(event.target.value)} />
      <button type="button" onClick={() => setVisible((visible) => !visible)}>
        Toggle table
      </button>
      <LazyMessageResponse mode="static">{`- First\n- **Second** ${text}`}</LazyMessageResponse>
      {visible && (
        <LazyMessageResponse mode="static">
          {"| Region | Size |\n| --- | --- |\n| North | 3 |"}
        </LazyMessageResponse>
      )}
    </>
  )
}

function ControlledJson() {
  const [generation, remount] = useState(0)
  const [value, setValue] = useState<unknown>({ id: 0 })
  const [changes, setChanges] = useState<unknown[]>([])
  return (
    <>
      <JsonEditor
        key={generation}
        value={value}
        onChange={(next) => setChanges((items) => [...items, next])}
        ariaLabel="Probe"
      />
      {Object.entries({
        external: () => ({ external: true }),
        ack1: () => changes[0],
        ack2: () => changes[1],
        clone: () => structuredClone(changes[0]),
        replay: () => ({ id: 1 }),
        normalizeCurrent: () => {
          const copy = value as { id: number }
          copy.id = 8
          setChanges((items) => [...items])
          return copy
        },
        normalize: () => {
          const first = changes[0] as { id: number }
          first.id = 9
          setChanges((items) => [...items])
          return first
        },
        reset: () => ({ id: 0 }),
      }).map(([name, next]) => (
        <button
          key={name}
          type="button"
          id={name}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setValue(next())}
        >
          {name}
        </button>
      ))}
      <button
        type="button"
        id="discard"
        onClick={() => {
          setChanges([])
          remount((current) => current + 1)
        }}
      >
        Discard draft
      </button>
      <button type="button" id="blur">
        Blur
      </button>
      <output>{JSON.stringify({ num: changes.length, value })}</output>
    </>
  )
}

function LiveChoices() {
  const [models, setModels] = useState<ModelSelectorOption[]>()
  const [changed, setChanged] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [value, setValue] = useState("model")
  useEffect(() => {
    const refresh = () => setChanged((current) => !current)
    const disable = () => setDisabled((current) => !current)
    const replaceModels = (event: Event) =>
      setModels((event as CustomEvent<ModelSelectorOption[]>).detail)
    window.addEventListener("replace-models", replaceModels)
    window.addEventListener("refresh-choices", refresh)
    window.addEventListener("toggle-availability", disable)
    return () => {
      window.removeEventListener("replace-models", replaceModels)
      window.removeEventListener("refresh-choices", refresh)
      window.removeEventListener("toggle-availability", disable)
    }
  }, [])
  return (
    <>
      <ModelSelector
        models={
          models ?? [
            { id: "model", name: "First" },
            { id: " model ", name: changed ? "Renamed" : "Second" },
          ]
        }
        value={value}
        onValueChange={setValue}
        disabled={disabled}
      />
      <InlineCitation
        sources={(changed ? ["A"] : ["A", "B"]).map((title) => ({
          title,
          href: `https://example.com/${title}`,
        }))}
      />
    </>
  )
}

function Fixture() {
  const [json, setJson] = useState<unknown>({ enabled: true, name: "Original" })
  const [color, setColor] = useState("#2563eb")
  const [disabled, setDisabled] = useState(false)
  const [submission, setSubmission] = useState("")
  const [sheetVisible, setSheetVisible] = useState(true)
  const sheetState = useTableSheetState()
  const component = new URLSearchParams(window.location.search).get("component")

  if (component === "choices") return <LiveChoices />
  if (component === "queue") return <AiQueueOverviewDemo locale="en" />
  if (component === "replies") return <Replies />
  if (component === "add-field-form") return <AddFieldFormDemo />
  if (component === "attr-inspector") return <AttrInspectorDemo />
  if (component === "raster-style-panel") return <RasterStylePanelDemo />
  if (component === "code-block") {
    return <CodeBlock code={'{\r  "count": 1\r}'} language="json" showLineNumbers />
  }
  if (component === "json-viewer") return <JsonViewerOverviewDemo />
  if (component === "multi-submit") {
    return (
      <PromptInput onSubmit={({ text }) => setSubmission(text)}>
        <PromptInputTextarea />
        <PromptInputSubmit disabled aria-label="Unavailable" />
        <PromptInputSubmit aria-label="Send" />
        <output>{submission}</output>
      </PromptInput>
    )
  }
  if (component === "prompt") {
    return (
      <PromptInput
        id="prompt"
        onSubmit={({ files }, event) => {
          setSubmission(`${event.currentTarget.id} ${files.length} ${event.isDefaultPrevented()}`)
        }}
      >
        <PromptInputSubmit aria-label="Send" />
        <output>{submission}</output>
      </PromptInput>
    )
  }

  if (component === "controlled-json") return <ControlledJson />
  if (component === "json") {
    return (
      <>
        <JsonEditor value={json} onChange={setJson} ariaLabel="JSON document" />
        <button type="button" onClick={() => setJson({ external: true })}>
          Load external JSON
        </button>
        <output>{JSON.stringify(json)}</output>
      </>
    )
  }

  if (component === "band-stat") {
    return (
      <BandStat
        data={{
          band: "B1",
          name: "Reflectance",
          type: "FLOAT64",
          min: 0.01,
          max: 0.09,
          mean: 0.05,
          stddev: 0.02,
          histogram: Array.from({ length: 64 }, (_, index) => index + 13),
        }}
        labels={{
          min: "Minimum",
          max: "Maximum",
          mean: "Mean",
          stddev: "Standard deviation",
          histogram: "Histogram",
          histogramMeta: "64 bins",
          histogramXAxis: "Value",
          histogramYAxis: "Count",
          histogramCount: "Pixel count",
        }}
      />
    )
  }

  if (component === "sheet") {
    return (
      <>
        <button type="button" onClick={() => setSheetVisible((visible) => !visible)}>
          Toggle sheet
        </button>
        <output aria-label="Sheet height">{sheetState.height}</output>
        {sheetVisible && (
          <AttrTableSheet state={sheetState} fullscreenLabel="Toggle fullscreen" closeLabel="Close">
            Table contents
          </AttrTableSheet>
        )}
      </>
    )
  }

  return (
    <>
      <ColorInput
        value={color}
        onTextChange={setColor}
        aria-label="Color"
        swatchLabel="Choose color"
        disabled={disabled}
      />
      <button type="button" onClick={() => setColor("")}>
        Clear externally
      </button>
      <button type="button" onClick={() => setDisabled((value) => !value)}>
        Toggle disabled
      </button>
      <output>{color}</output>
    </>
  )
}

const root = document.getElementById("root")
if (!root) throw new Error("Missing fixture root")
if (root.hasChildNodes()) {
  const rich = new URLSearchParams(location.search).has("rich")
  const selector = rich ? "input" : "#plain"
  const original = root.querySelector(selector)
  hydrateRoot(root, <BranchFixture initialBranch={rich ? 0 : 1} />, {
    onRecoverableError(error) {
      throw error
    },
  })
  root.addEventListener(
    "click",
    () => {
      if (root.querySelector(selector) !== original)
        throw new Error("Hydration replaced the response")
    },
    { once: true },
  )
} else {
  createRoot(root).render(<Fixture />)
}
