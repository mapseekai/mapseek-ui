import { Spinner } from "@registry/ui/spinner"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "加载状态",
    loadingText: "正在加载地图瓦片…",
  },
  en: {
    sectionTitle: "Loading state",
    loadingText: "Loading map tiles…",
  },
} as const

export function SpinnerOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Spinner /> {demoLabels.loadingText}
      </div>
    </Section>
  )
}
