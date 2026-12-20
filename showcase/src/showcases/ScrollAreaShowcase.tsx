import { ScrollArea } from "@registry/ui/scroll-area"
import { IconPhoto } from "@tabler/icons-react"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "受限滚动容器",
    tile: (index: number) => `影像瓦片 ${index}`,
  },
  en: {
    sectionTitle: "Contained overflow",
    tile: (index: number) => `Imagery tile ${index}`,
  },
} as const

export function ScrollAreaOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const imageryTileLabels = Array.from({ length: 12 }, (_, index) => demoLabels.tile(index + 1))

  return (
    <Section title={demoLabels.sectionTitle}>
      <div className="w-full max-w-xl overflow-hidden rounded-lg border border-border">
        <ScrollArea className="h-36 w-full">
          <div className="space-y-2 p-3">
            {imageryTileLabels.map((label) => (
              <div key={label} className="flex items-center gap-2 text-xs">
                <IconPhoto className="size-3.5 text-muted-foreground" /> {label}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </Section>
  )
}
