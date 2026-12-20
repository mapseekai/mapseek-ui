import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@registry/ui/avatar"
import { IconCheck } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    initialsTitle: "文字占位头像",
    sizesTitle: "尺寸与角标",
    groupTitle: "头像组",
  },
  en: {
    initialsTitle: "Fallback initials",
    sizesTitle: "Sizes and badge",
    groupTitle: "Group",
  },
} as const

export function AvatarOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="w-full space-y-8">
      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.initialsTitle}
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <Avatar>
            <AvatarFallback>ZW</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>GS</AvatarFallback>
          </Avatar>
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.sizesTitle}
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <Avatar size="sm" data-demo="avatar-size-sm">
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar data-demo="avatar-size-default">
            <AvatarFallback>MD</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <Avatar size="lg" data-demo="avatar-size-lg">
            <AvatarFallback>LG</AvatarFallback>
            <AvatarBadge>
              <IconCheck />
            </AvatarBadge>
          </Avatar>
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.groupTitle}
        </h4>
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>RD</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>QA</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>OP</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </section>
    </div>
  )
}
