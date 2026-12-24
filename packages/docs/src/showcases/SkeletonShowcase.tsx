import { Skeleton } from "@registry/ui/skeleton"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    linesSection: "基础骨架",
    cardSection: "卡片骨架",
  },
  en: {
    linesSection: "Basic skeleton",
    cardSection: "Card skeleton",
  },
} as const

export function SkeletonOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="grid w-full max-w-sm gap-8">
      <section className="flex flex-col gap-3" data-demo="skeleton-lines">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.linesSection}
        </h4>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
            <Skeleton className="h-12 w-12" />
          </div>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-44" />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3" data-demo="skeleton-card">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.cardSection}
        </h4>
        <div className="flex w-full flex-col gap-3">
          <Skeleton className="aspect-video w-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </section>
    </div>
  )
}
