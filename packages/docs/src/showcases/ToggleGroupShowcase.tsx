import { ToggleGroup, ToggleGroupItem } from "@registry/ui/toggle-group"
import { IconBold, IconItalic, IconUnderline } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    bold: "切换粗体",
    italic: "切换斜体",
    underline: "切换下划线",
  },
  en: {
    bold: "Toggle bold",
    italic: "Toggle italic",
    underline: "Toggle underline",
  },
} as const

export function ToggleGroupOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <ToggleGroup variant="outline" multiple>
      <ToggleGroupItem value="bold" aria-label={demoLabels.bold}>
        <IconBold aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label={demoLabels.italic}>
        <IconItalic aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label={demoLabels.underline}>
        <IconUnderline aria-hidden />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
