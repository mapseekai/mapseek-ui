import { AspectRatio } from "@registry/ui/aspect-ratio"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "16:9 内容画框",
    previewText: "16:9 地图预览区域",
  },
  en: {
    sectionTitle: "16:9 content frame",
    previewText: "16:9 map preview",
  },
} as const

export function AspectRatioOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <div className="max-w-xl overflow-hidden rounded-lg border border-border bg-muted">
        <AspectRatio ratio={16 / 9}>
          <div className="absolute inset-0 grid place-items-center text-xs text-muted-foreground">
            {demoLabels.previewText}
          </div>
        </AspectRatio>
      </div>
    </Section>
  )
}
