import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@registry/ui/select"
import type { LocalizedDemoProps } from "./types"

const fruitItems = {
  "zh-CN": [
    { label: "选择水果", value: null },
    { label: "苹果", value: "apple" },
    { label: "香蕉", value: "banana" },
    { label: "蓝莓", value: "blueberry" },
    { label: "葡萄", value: "grapes" },
    { label: "菠萝", value: "pineapple" },
  ],
  en: [
    { label: "Select a fruit", value: null },
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Blueberry", value: "blueberry" },
    { label: "Grapes", value: "grapes" },
    { label: "Pineapple", value: "pineapple" },
  ],
} as const

const labels = {
  "zh-CN": {
    fruits: "水果",
    widths: "宽度模式",
    sizes: "尺寸",
  },
  en: {
    fruits: "Fruits",
    widths: "Widths",
    sizes: "Sizes",
  },
} as const

const sizes = ["xs", "sm", "default", "lg"] as const

export function SelectOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const items = [...fruitItems[locale]]

  return (
    <div className="grid w-full max-w-xs gap-8">
      <section className="flex flex-col gap-3" data-demo="select-widths">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.widths}
        </h4>
        <div className="flex flex-col gap-3">
          <Select items={items}>
            <SelectTrigger width="fixed">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>{demoLabels.fruits}</SelectLabel>
                {items.map((item) => (
                  <SelectItem key={item.label} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select items={items} defaultValue="apple">
            <SelectTrigger width="content">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>{demoLabels.fruits}</SelectLabel>
                {items.map((item) => (
                  <SelectItem key={item.label} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </section>

      <section className="flex flex-col gap-3" data-demo="select-small">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.sizes}
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Select key={size} items={items} defaultValue="apple">
              <SelectTrigger size={size} width="content">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>{demoLabels.fruits}</SelectLabel>
                  {items.map((item) => (
                    <SelectItem key={item.label} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          ))}
        </div>
      </section>
    </div>
  )
}
