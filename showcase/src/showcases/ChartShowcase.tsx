import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@registry/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    title: "月度要素数量统计",
    features: "要素数量",
    months: ["1 月", "2 月", "3 月", "4 月"],
  },
  en: {
    title: "Monthly feature count",
    features: "Features",
    months: ["Jan", "Feb", "Mar", "Apr"],
  },
} as const

export function ChartOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const data = [
    { month: demoLabels.months[0], features: 186 },
    { month: demoLabels.months[1], features: 305 },
    { month: demoLabels.months[2], features: 237 },
    { month: demoLabels.months[3], features: 273 },
  ]
  const config = {
    features: { label: demoLabels.features, color: "var(--chart-1)" },
  } satisfies ChartConfig

  return (
    <section className="max-w-2xl space-y-3">
      <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
        {demoLabels.title}
      </h4>
      <ChartContainer variant="panel" config={config} className="h-64 w-full">
        <BarChart data={data} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="features" fill="var(--color-features)" />
        </BarChart>
      </ChartContainer>
    </section>
  )
}
