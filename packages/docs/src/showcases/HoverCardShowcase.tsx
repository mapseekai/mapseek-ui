import { Button } from "@registry/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@registry/ui/hover-card"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    trigger: "悬停查看",
    description: "React 全栈框架，由 @vercel 创建并维护。",
    joined: "加入于 2021 年 12 月",
  },
  en: {
    trigger: "Hover Here",
    description: "The React Framework – created and maintained by @vercel.",
    joined: "Joined December 2021",
  },
} as const

export function HoverCardOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <HoverCard>
      <HoverCardTrigger delay={10} closeDelay={100} render={<Button variant="link" />}>
        {demoLabels.trigger}
      </HoverCardTrigger>
      <HoverCardContent data-demo="hover-card-content" className="w-64">
        <div className="flex flex-col gap-0.5">
          <div className="font-semibold">@nextjs</div>
          <div>{demoLabels.description}</div>
          <div className="mt-1 text-xs text-muted-foreground">{demoLabels.joined}</div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
