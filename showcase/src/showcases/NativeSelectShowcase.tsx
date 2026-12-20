import { NativeSelect, NativeSelectOption } from "@registry/ui/native-select"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "原生下拉选择器",
    ariaLabel: "坐标参考系",
  },
  en: {
    sectionTitle: "Browser-native select",
    ariaLabel: "Coordinate reference system",
  },
} as const

export function NativeSelectOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <NativeSelect aria-label={demoLabels.ariaLabel} defaultValue="epsg4326">
        <NativeSelectOption value="epsg4326">EPSG:4326</NativeSelectOption>
        <NativeSelectOption value="epsg3857">EPSG:3857</NativeSelectOption>
      </NativeSelect>
    </Section>
  )
}
