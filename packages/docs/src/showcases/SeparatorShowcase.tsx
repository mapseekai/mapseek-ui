import { Separator } from "@registry/ui/separator"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    horizontalSection: "水平分隔线",
    verticalSection: "垂直分隔线",
    tagline: "构建设计系统的基础组件库",
    body: "一组设计精良、可自由定制、扩展和二次开发的组件。",
    blog: "博客",
    docs: "文档",
    source: "源码",
  },
  en: {
    horizontalSection: "Horizontal",
    verticalSection: "Vertical",
    tagline: "The Foundation for your Design System",
    body: "A set of beautifully designed components that you can customize, extend, and build on.",
    blog: "Blog",
    docs: "Docs",
    source: "Source",
  },
} as const

export function SeparatorOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3" data-demo="separator-horizontal">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.horizontalSection}
        </h4>
        <div className="flex max-w-sm flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1.5">
            <div className="leading-none font-medium">shadcn/ui</div>
            <div className="text-muted-foreground">{demoLabels.tagline}</div>
          </div>
          <Separator />
          <div>{demoLabels.body}</div>
        </div>
      </section>

      <section className="flex flex-col gap-3" data-demo="separator-vertical">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.verticalSection}
        </h4>
        <div className="flex h-5 items-center gap-4 text-sm">
          <div>{demoLabels.blog}</div>
          <Separator orientation="vertical" />
          <div>{demoLabels.docs}</div>
          <Separator orientation="vertical" />
          <div>{demoLabels.source}</div>
        </div>
      </section>
    </div>
  )
}
