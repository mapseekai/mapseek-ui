import { Badge } from "@registry/ui/badge"
import { IconCircleCheck } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    variantsSection: "变体",
    iconSection: "带图标",
    default: "徽章",
    secondary: "次要",
    destructive: "危险",
    outline: "描边",
    ghost: "幽灵",
    link: "链接",
    verified: "已验证",
  },
  en: {
    variantsSection: "Variants",
    iconSection: "With icon",
    default: "Badge",
    secondary: "Secondary",
    destructive: "Destructive",
    outline: "Outline",
    ghost: "Ghost",
    link: "Link",
    verified: "Verified",
  },
} as const

export function BadgeOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.variantsSection}
        </h4>
        <div className="flex flex-wrap gap-2">
          <Badge data-demo="badge-variant-default">{demoLabels.default}</Badge>
          <Badge data-demo="badge-variant-secondary" variant="secondary">
            {demoLabels.secondary}
          </Badge>
          <Badge data-demo="badge-variant-destructive" variant="destructive">
            {demoLabels.destructive}
          </Badge>
          <Badge data-demo="badge-variant-outline" variant="outline">
            {demoLabels.outline}
          </Badge>
          <Badge data-demo="badge-variant-ghost" variant="ghost">
            {demoLabels.ghost}
          </Badge>
          <Badge data-demo="badge-variant-link" variant="link">
            {demoLabels.link}
          </Badge>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.iconSection}
        </h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <IconCircleCheck aria-hidden data-icon="inline-start" />
            {demoLabels.verified}
          </Badge>
          <Badge variant="outline">99+</Badge>
        </div>
      </section>
    </div>
  )
}
