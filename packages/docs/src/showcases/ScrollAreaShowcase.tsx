import { ScrollArea } from "@registry/ui/scroll-area"
import { Separator } from "@registry/ui/separator"
import { Fragment } from "react"
import type { LocalizedDemoProps } from "./types"

const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`)

const labels = {
  "zh-CN": {
    tags: "版本标签",
  },
  en: {
    tags: "Tags",
  },
} as const

export function ScrollAreaOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="w-48 rounded-md border border-border">
      <ScrollArea className="h-72 w-full">
        <div className="p-4">
          <h4 className="mb-4 text-sm leading-none font-medium">{demoLabels.tags}</h4>
          {tags.map((tag) => (
            <Fragment key={tag}>
              <div className="text-sm">{tag}</div>
              <Separator className="my-2" />
            </Fragment>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
