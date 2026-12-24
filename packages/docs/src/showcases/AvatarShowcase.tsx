import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@registry/ui/avatar"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicSection: "基础与徽章",
    sizesSection: "尺寸规格",
    groupSection: "头像组",
  },
  en: {
    basicSection: "Basic & badge",
    sizesSection: "Sizes",
    groupSection: "Avatar group",
  },
} as const

export function AvatarOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="w-full space-y-8">
      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basicSection}
        </h4>
        <div className="flex flex-row flex-wrap items-center gap-6">
          <Avatar>
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>ER</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.sizesSection}
        </h4>
        <div className="flex flex-row flex-wrap items-center gap-4">
          <Avatar size="sm" data-demo="avatar-size-sm">
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar data-demo="avatar-size-default">
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar size="lg" data-demo="avatar-size-lg">
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.groupSection}
        </h4>
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </section>
    </div>
  )
}
