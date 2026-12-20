import type { JsonEditorProps } from "@registry/blocks/json-editor"
import { LayerStyleEditor, type LayerStyleEditorTab } from "@registry/blocks/layer-style-editor"
import { Button } from "@registry/ui/button"
import { useEffect, useState } from "react"
import { buildLayerEditorSections } from "./layer-editor-sections"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    heading: "完整样式编辑面板",
    title: "图层：'background'",
    intro: "统一右侧样式编辑器的 header、操作菜单、关闭按钮、底部 tabs 和内部分组。",
    ariaLabel: "图层编辑器",
    actionMenu: "图层选项",
    close: "关闭图层编辑器",
    duplicate: "复制图层",
    hide: "隐藏",
    moveUp: "上移图层",
    delete: "删除",
    closed: "已关闭",
    selectedAction: "已选择操作",
    tabStyle: "样式",
    tabData: "数据",
    tabJson: "JSON",
    jsonLoading: "正在加载 JSON 编辑器…",
    jsonLoadError: "JSON 编辑器加载失败。以下为当前样式的只读预览。",
    retry: "重试",
  },
  en: {
    heading: "Complete style editor panel",
    title: "Layer: 'background'",
    intro:
      "A complete right-side editor shell with header actions, close control, tabs, and grouped sections.",
    ariaLabel: "Layer editor",
    actionMenu: "Layer options",
    close: "Close layer editor",
    duplicate: "Duplicate layer",
    hide: "Hide",
    moveUp: "Move layer up",
    delete: "Delete",
    closed: "Closed",
    selectedAction: "Selected action",
    tabStyle: "Style",
    tabData: "Data",
    tabJson: "JSON",
    jsonLoading: "Loading JSON editor…",
    jsonLoadError: "The JSON editor could not be loaded. The current style is shown read-only.",
    retry: "Retry",
  },
}

function LayerJsonEditor({ locale = "zh-CN", ...props }: JsonEditorProps & LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [editor, setEditor] = useState<typeof import("@/components/blocks/json-editor") | "error">()

  useEffect(() => {
    if (editor !== undefined) return

    let active = true
    void import("@/components/blocks/json-editor").then(
      (module) => {
        if (active) setEditor(module)
      },
      () => {
        if (active) setEditor("error")
      },
    )
    return () => {
      active = false
    }
  }, [editor])

  if (editor === undefined) {
    return (
      <p role="status" className="m-0 h-[360px] p-3 text-xs text-muted-foreground">
        {demoLabels.jsonLoading}
      </p>
    )
  }

  if (editor !== "error") return <editor.JsonEditor {...props} />

  return (
    <div className="h-[360px] space-y-2 overflow-auto p-3">
      <p role="alert" className="m-0 text-xs text-muted-foreground">
        {demoLabels.jsonLoadError}
      </p>
      <Button type="button" size="xs" variant="outline" onClick={() => setEditor(undefined)}>
        {demoLabels.retry}
      </Button>
      <pre className="m-0 font-mono text-xs">{JSON.stringify(props.value, null, 2)}</pre>
    </div>
  )
}

const initialStyleJson = {
  id: "background",
  type: "background",
  paint: {
    "background-color": "rgb(242,243,240)",
  },
}

export function LayerStyleEditorDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [status, setStatus] = useState<string>(demoLabels.intro)
  const [styleJson, setStyleJson] = useState<unknown>(initialStyleJson)
  const sections = buildLayerEditorSections(locale).map((section) =>
    section.id === "json"
      ? {
          ...section,
          children: (
            <LayerJsonEditor
              locale={locale}
              value={styleJson}
              onChange={setStyleJson}
              ariaLabel={`${demoLabels.title} ${demoLabels.tabJson}`}
              className="h-[360px] border-0"
            />
          ),
        }
      : section,
  )
  const tabs: LayerStyleEditorTab[] = [
    {
      id: "style",
      label: demoLabels.tabStyle,
      sections: sections.slice(0, 3),
    },
    {
      id: "data",
      label: demoLabels.tabData,
      sections: sections.slice(3, 4),
    },
    {
      id: "json",
      label: demoLabels.tabJson,
      sections: sections.slice(4),
      keepMounted: true,
    },
  ]

  return (
    <div className="space-y-3">
      <div>
        <h3 className="m-0 font-mono text-xs text-muted-foreground uppercase">
          {demoLabels.heading}
        </h3>
        <p className="mt-1 mb-0 max-w-2xl text-xs text-muted-foreground">{demoLabels.intro}</p>
      </div>
      <div className="h-[560px] w-full max-w-[420px] overflow-hidden rounded-lg border border-border">
        <LayerStyleEditor
          dataWdKey="docs-layer-style-editor"
          title={demoLabels.title}
          ariaLabel={demoLabels.ariaLabel}
          actionMenuLabel={demoLabels.actionMenu}
          closeLabel={demoLabels.close}
          onClose={() => setStatus(demoLabels.closed)}
          actions={[
            {
              id: "duplicate",
              label: demoLabels.duplicate,
              dataWdKey: "layer-style-editor-duplicate",
              onSelect: () => setStatus(`${demoLabels.selectedAction}: ${demoLabels.duplicate}`),
            },
            {
              id: "hide",
              label: demoLabels.hide,
              dataWdKey: "layer-style-editor-hide",
              onSelect: () => setStatus(`${demoLabels.selectedAction}: ${demoLabels.hide}`),
            },
            {
              id: "move-up",
              label: demoLabels.moveUp,
              dataWdKey: "layer-style-editor-move-up",
              onSelect: () => setStatus(`${demoLabels.selectedAction}: ${demoLabels.moveUp}`),
              disabled: true,
            },
            {
              id: "delete",
              label: demoLabels.delete,
              dataWdKey: "layer-style-editor-delete",
              onSelect: () => setStatus(`${demoLabels.selectedAction}: ${demoLabels.delete}`),
              variant: "destructive",
            },
          ]}
          tabs={tabs}
        />
      </div>
      <span
        data-demo-status="layer-style-editor"
        className="font-mono text-xs text-muted-foreground"
      >
        {status}
      </span>
    </div>
  )
}
