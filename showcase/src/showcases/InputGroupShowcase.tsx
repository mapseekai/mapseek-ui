import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@registry/ui/input-group"
import { IconSearch } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    prefixTitle: "前置图标",
    searchLabel: "搜索图层",
    searchPlaceholder: "搜索图层…",
    suffixTitle: "后置单位文本",
    longitude: "经度",
    invalidTitle: "校验错误态",
    invalidLabel: "无效的 EPSG 编码",
    blockTitle: "块级顶部附加区",
    notes: "备注",
    notesLabel: "图层备注",
    notesPlaceholder: "描述此图层的用途与来源…",
  },
  en: {
    prefixTitle: "Icon prefix",
    searchLabel: "Search layers",
    searchPlaceholder: "Search layers...",
    suffixTitle: "Text suffix",
    longitude: "Longitude",
    invalidTitle: "Invalid",
    invalidLabel: "Invalid EPSG code",
    blockTitle: "Block addon",
    notes: "Notes",
    notesLabel: "Layer notes",
    notesPlaceholder: "Describe this layer...",
  },
} as const

export function InputGroupOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="grid w-full max-w-sm gap-8">
      <section className="space-y-3" data-demo="input-group-prefix">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.prefixTitle}
        </h4>
        <InputGroup>
          <InputGroupAddon>
            <IconSearch size={14} stroke={1.75} />
          </InputGroupAddon>
          <InputGroupInput
            aria-label={demoLabels.searchLabel}
            placeholder={demoLabels.searchPlaceholder}
          />
        </InputGroup>
      </section>

      <section className="space-y-3" data-demo="input-group-suffix">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.suffixTitle}
        </h4>
        <InputGroup>
          <InputGroupInput aria-label={demoLabels.longitude} placeholder="0.00000" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>deg</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section className="space-y-3" data-demo="input-group-invalid">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.invalidTitle}
        </h4>
        <InputGroup>
          <InputGroupInput aria-label={demoLabels.invalidLabel} aria-invalid defaultValue="EPSG:" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>CRS</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section className="space-y-3" data-demo="input-group-textarea">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.blockTitle}
        </h4>
        <InputGroup>
          <InputGroupAddon align="block-start">
            <InputGroupText>{demoLabels.notes}</InputGroupText>
          </InputGroupAddon>
          <InputGroupTextarea
            aria-label={demoLabels.notesLabel}
            placeholder={demoLabels.notesPlaceholder}
          />
        </InputGroup>
      </section>
    </div>
  )
}
