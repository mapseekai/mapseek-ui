import { Toggle } from "@registry/ui/toggle"
import { IconBookmark } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    bookmark: "书签",
    toggleBookmark: "切换书签",
  },
  en: {
    bookmark: "Bookmark",
    toggleBookmark: "Toggle bookmark",
  },
} as const

export function ToggleOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle aria-label={demoLabels.toggleBookmark} size="sm" variant="outline">
        <IconBookmark aria-hidden className="group-aria-pressed/toggle:fill-foreground" />
        {demoLabels.bookmark}
      </Toggle>
      <Toggle aria-label={demoLabels.toggleBookmark} size="sm" variant="outline" defaultPressed>
        <IconBookmark aria-hidden className="group-aria-pressed/toggle:fill-foreground" />
        {demoLabels.bookmark}
      </Toggle>
    </div>
  )
}
