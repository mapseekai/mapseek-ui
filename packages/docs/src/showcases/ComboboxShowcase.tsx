import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@registry/ui/combobox"
import type { LocalizedDemoProps } from "./types"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const

const labels = {
  "zh-CN": {
    placeholder: "选择框架",
    empty: "未找到匹配项。",
  },
  en: {
    placeholder: "Select a framework",
    empty: "No items found.",
  },
} as const

export function ComboboxOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="w-full max-w-xs">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder={demoLabels.placeholder} showClear />
        <ComboboxContent>
          <ComboboxEmpty>{demoLabels.empty}</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
