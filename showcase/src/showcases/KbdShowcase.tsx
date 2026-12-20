import { Kbd, KbdGroup } from "@registry/ui/kbd"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "键盘快捷键",
    hint: "按下快捷键快速搜索当前工作空间：",
  },
  en: {
    sectionTitle: "Keyboard shortcut",
    hint: "Search the current workspace with",
  },
} as const

export function KbdOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <p className="text-xs text-muted-foreground">
        {demoLabels.hint}{" "}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        {locale === "en" ? "." : "。"}
      </p>
    </Section>
  )
}
