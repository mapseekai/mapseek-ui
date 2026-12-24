import { Button } from "@registry/ui/button"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@registry/ui/chart"
import { useMemo, useState } from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import type { LocalizedDemoProps } from "./types"

const chartData = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-06", desktop: 301, mobile: 340 },
  { date: "2024-04-07", desktop: 245, mobile: 180 },
  { date: "2024-04-08", desktop: 409, mobile: 320 },
  { date: "2024-04-09", desktop: 59, mobile: 110 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-11", desktop: 327, mobile: 350 },
  { date: "2024-04-12", desktop: 292, mobile: 210 },
  { date: "2024-04-13", desktop: 342, mobile: 380 },
  { date: "2024-04-14", desktop: 137, mobile: 220 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-16", desktop: 138, mobile: 190 },
  { date: "2024-04-17", desktop: 446, mobile: 360 },
  { date: "2024-04-18", desktop: 364, mobile: 410 },
]

const labels = {
  "zh-CN": {
    title: "交互式柱状图",
    description: "展示最近一段时间的桌面端与移动端访问量",
    desktop: "桌面端",
    mobile: "移动端",
  },
  en: {
    title: "Bar Chart - Interactive",
    description: "Showing total visitors for desktop and mobile",
    desktop: "Desktop",
    mobile: "Mobile",
  },
} as const

export function ChartOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [activeChart, setActiveChart] = useState<"desktop" | "mobile">("desktop")

  const chartConfig = {
    desktop: { label: demoLabels.desktop, color: "var(--chart-2)" },
    mobile: { label: demoLabels.mobile, color: "var(--chart-1)" },
  } satisfies ChartConfig

  const total = useMemo(
    () => ({
      desktop: chartData.reduce((acc, curr) => acc + curr.desktop, 0),
      mobile: chartData.reduce((acc, curr) => acc + curr.mobile, 0),
    }),
    [],
  )

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
            {demoLabels.title}
          </h4>
          <p className="text-xs text-muted-foreground">{demoLabels.description}</p>
        </div>
        <div className="flex gap-2">
          {(["desktop", "mobile"] as const).map((key) => (
            <Button
              key={key}
              size="sm"
              variant={activeChart === key ? "secondary" : "outline"}
              onClick={() => setActiveChart(key)}
            >
              <span>{chartConfig[key].label}</span>
              <span className="font-mono tabular-nums">{total[key].toLocaleString()}</span>
            </Button>
          ))}
        </div>
      </div>
      <ChartContainer variant="panel" config={chartConfig} className="h-64 w-full">
        <BarChart data={chartData} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => String(value).slice(5)}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
