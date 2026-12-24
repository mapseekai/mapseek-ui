import { Button } from "@registry/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@registry/ui/item"
import { IconChevronRight, IconRosetteDiscountCheck } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicTitle: "基础条目",
    basicDesc: "包含标题和说明文字的简洁条目。",
    action: "操作",
    verifiedTitle: "你的账户资料已通过验证。",
  },
  en: {
    basicTitle: "Basic Item",
    basicDesc: "A simple item with title and description.",
    action: "Action",
    verifiedTitle: "Your profile has been verified.",
  },
} as const

export function ItemOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>{demoLabels.basicTitle}</ItemTitle>
          <ItemDescription>{demoLabels.basicDesc}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            {demoLabels.action}
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm" render={<a href="#verified" />}>
        <ItemMedia>
          <IconRosetteDiscountCheck aria-hidden className="size-5" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{demoLabels.verifiedTitle}</ItemTitle>
        </ItemContent>
        <ItemActions>
          <IconChevronRight aria-hidden className="size-4" />
        </ItemActions>
      </Item>
    </div>
  )
}
