import { PlaceholderGlyph } from "@registry/blocks/placeholder-glyph"
import { Button } from "@registry/ui/button"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    toggleTone: "切换 muted",
    tone: "当前色调",
    normal: "普通",
    muted: "muted",
    glyphs: [
      { seed: "search", label: "搜索" },
      { seed: "layer", label: "图层" },
      { seed: "heatmap", label: "热力图" },
      { seed: "poi", label: "POI" },
      { seed: "g_basic-0", label: "基础 0" },
      { seed: "g_map-3", label: "地图 3" },
      { seed: "sp_basic-2", label: "雪碧 2" },
      { seed: "delta", label: "Delta" },
    ],
  },
  en: {
    toggleTone: "Toggle muted",
    tone: "Current tone",
    normal: "normal",
    muted: "muted",
    glyphs: [
      { seed: "search", label: "search" },
      { seed: "layer", label: "layer" },
      { seed: "heatmap", label: "heatmap" },
      { seed: "poi", label: "poi" },
      { seed: "g_basic-0", label: "g_basic-0" },
      { seed: "g_map-3", label: "g_map-3" },
      { seed: "sp_basic-2", label: "sp_basic-2" },
      { seed: "delta", label: "delta" },
    ],
  },
}

export function PlaceholderGlyphDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [mono, setMono] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={mono}
          data-demo-action="placeholder-glyph-toggle"
          onClick={() => setMono((current) => !current)}
        >
          {demoLabels.toggleTone}
        </Button>
        <span
          role="status"
          data-demo-status="placeholder-glyph"
          className="text-body-sm text-muted-foreground"
        >
          {demoLabels.tone}: {mono ? demoLabels.muted : demoLabels.normal}
        </span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] gap-px overflow-hidden rounded-lg border border-border bg-border">
        {demoLabels.glyphs.map((item) => (
          <div
            key={item.seed}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 bg-background p-2"
          >
            <PlaceholderGlyph size={28} seed={item.seed} mono={mono} />
            <span data-demo-caption="placeholder-glyph" className="text-body-sm text-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-6 overflow-x-auto">
        {[16, 24, 32, 48, 72].map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <PlaceholderGlyph size={size} seed="g_map-3" mono={mono} />
            <span
              data-demo-caption="placeholder-glyph"
              className="tnum text-body-sm text-foreground"
            >
              {size}px
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
