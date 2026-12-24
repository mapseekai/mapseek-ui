import { Kbd, KbdGroup } from "@registry/ui/kbd"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    modifiers: "修饰键",
    shortcut: "组合快捷键",
  },
  en: {
    modifiers: "Modifier keys",
    shortcut: "Key combination",
  },
} as const

export function KbdOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex flex-col items-start gap-6">
      <section className="flex flex-col gap-2">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.modifiers}
        </h4>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd>
        </KbdGroup>
      </section>
      <section className="flex flex-col gap-2">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.shortcut}
        </h4>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>B</Kbd>
        </KbdGroup>
      </section>
    </div>
  )
}
