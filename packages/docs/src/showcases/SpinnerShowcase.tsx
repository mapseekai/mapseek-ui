import { Button } from "@registry/ui/button"
import { Item, ItemContent, ItemMedia, ItemTitle } from "@registry/ui/item"
import { Spinner } from "@registry/ui/spinner"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    processing: "正在处理付款…",
    amount: "¥100.00",
    loading: "加载中…",
    saving: "请稍候",
  },
  en: {
    processing: "Processing payment...",
    amount: "$100.00",
    loading: "Loading...",
    saving: "Please wait",
  },
} as const

export function SpinnerOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Item variant="muted">
        <ItemMedia>
          <Spinner />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>
            <span className="line-clamp-1">{demoLabels.processing}</span>
          </ItemTitle>
        </ItemContent>
        <ItemContent className="flex-none justify-end">
          <span className="text-sm tabular-nums">{demoLabels.amount}</span>
        </ItemContent>
      </Item>
      <div className="flex flex-wrap gap-2">
        <Button disabled size="sm">
          <Spinner aria-hidden data-icon="inline-start" />
          {demoLabels.loading}
        </Button>
        <Button variant="outline" disabled size="sm">
          <Spinner aria-hidden data-icon="inline-start" />
          {demoLabels.saving}
        </Button>
      </div>
    </div>
  )
}
