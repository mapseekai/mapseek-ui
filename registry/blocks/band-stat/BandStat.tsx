import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"
import type { BandStatLabels, BandStatProps } from "./types"

/**
 * Single-band statistics block (Layer 2 presentational block).
 * Header (band chip + name + data-type chip), four metrics, and a 64-bin histogram.
 * All copy is injected through props; no i18n or side effects.
 */
export function BandStat({ data, labels }: BandStatProps) {
  const maxBin = Math.max(0, ...data.histogram)
  const chartConfig = {
    count: {
      label: labels.histogramCount,
      color: "var(--primary)",
    },
  } satisfies ChartConfig
  const binCount = data.histogram.length
  const span = data.max - data.min
  const bins = Math.max(1, binCount)
  const width = Number.isFinite(span) ? span / bins : data.max / bins - data.min / bins
  const formatPixel = pixelFormatter(Math.max(Math.abs(data.min), Math.abs(data.max)), width)
  const valueAt = (position: number) => {
    const ratio = position / bins
    if (ratio === 0) return data.min
    if (ratio === 1) return data.max
    // Opposite finite endpoints can have an infinite difference.
    return Number.isFinite(span)
      ? data.min + span * ratio
      : data.min * (1 - ratio) + data.max * ratio
  }
  const histogramData = data.histogram.map((count, index) => ({
    bin: index,
    count,
    range: `${formatPixel(valueAt(index))} - ${formatPixel(valueAt(index + 1))}`,
  }))
  const xTickIndexes =
    binCount <= 5
      ? histogramData.map((bin) => bin.bin)
      : [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round((binCount - 1) * ratio))
  const yTicks =
    maxBin === 0
      ? [0]
      : [maxBin, maxBin * 0.75, maxBin * 0.5, maxBin * 0.25, 0].map((value) => Math.round(value))

  const formatTooltipLabel = (_value: unknown, payload: unknown) => {
    const first = Array.isArray(payload) ? payload[0] : undefined
    if (
      first &&
      typeof first === "object" &&
      "payload" in first &&
      first.payload &&
      typeof first.payload === "object" &&
      "range" in first.payload
    ) {
      return String(first.payload.range)
    }

    return labels.histogram
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-dashed border-border px-4 py-3">
        <span className="mono inline-flex size-7 items-center justify-center rounded-md bg-primary/10 text-body-md-medium text-primary">
          {data.band}
        </span>
        <span
          className="min-w-0 flex-1 truncate text-headline-sm text-foreground"
          title={data.name}
        >
          {data.name}
        </span>
        <Tag color="orange" size="sm">
          {data.type}
        </Tag>
      </div>

      {/* Metrics */}
      <div className="mx-4 mt-3 grid grid-cols-2 overflow-hidden rounded-md border border-border sm:grid-cols-4">
        <Metric
          className="border-r border-b border-border sm:border-b-0"
          label={labels.min}
          value={data.min}
        />
        <Metric
          className="border-b border-border sm:border-r sm:border-b-0"
          label={labels.max}
          value={data.max}
        />
        <Metric className="border-r border-border" label={labels.mean} value={data.mean} />
        <Metric label={labels.stddev} value={data.stddev} />
      </div>

      {/* Histogram */}
      <div className="px-4 py-3">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-body-sm text-muted-foreground">{labels.histogram}</span>
            <span className="mono text-body-sm text-muted-foreground">{labels.histogramMeta}</span>
          </div>
          <span className="mono tnum text-body-sm text-muted-foreground">
            {formatMetric(data.min)} – {formatMetric(data.max)}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-[20px_minmax(0,1fr)] gap-2">
          <div className="flex items-center justify-center">
            <span className="mono -rotate-90 text-label-md whitespace-nowrap text-muted-foreground uppercase">
              {labels.histogramYAxis}
            </span>
          </div>
          <ChartContainer
            variant="panel"
            config={chartConfig}
            className="h-52 w-full"
            initialDimension={{ width: 640, height: 208 }}
          >
            <BarChart
              accessibilityLayer
              data={histogramData}
              margin={{ top: 8, right: 8, bottom: 2, left: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="bin"
                ticks={xTickIndexes}
                tickFormatter={(value) => formatPixel(valueAt(Number(value) + 0.5))}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={12}
              />
              <YAxis
                dataKey="count"
                domain={[0, maxBin || 1]}
                ticks={yTicks}
                tickFormatter={(value) => compactNumber(Number(value))}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={44}
                allowDecimals={false}
              />
              <ChartTooltip
                cursor={{ fill: "var(--muted)", fillOpacity: 0.55 }}
                isAnimationActive={false}
                useTranslate3d
                content={
                  <ChartTooltipContent indicator="line" labelFormatter={formatTooltipLabel} />
                }
              />
              <Bar dataKey="count" fill="var(--color-count)" radius={0} />
            </BarChart>
          </ChartContainer>
        </div>
        <div className="mono mt-1 ml-7 text-center text-label-md text-muted-foreground uppercase">
          {labels.histogramXAxis}
        </div>
      </div>
    </div>
  )
}

function compactNumber(v: number): string {
  const rounded = Math.round(v)
  return rounded >= 1000 ? `${Math.round(rounded / 1000)}k` : `${rounded}`
}

function pixelFormatter(magnitude: number, width: number) {
  // Preserve narrow bins even when the values share many leading digits.
  const digits = width > 0 ? Math.ceil(Math.log10(magnitude) - Math.log10(width)) + 4 : 17
  const formatter = new Intl.NumberFormat(undefined, {
    maximumSignificantDigits: Math.min(17, Math.max(6, digits)),
    notation: pixelNotation(magnitude),
    useGrouping: false,
  })
  return (value: number) => (value === 0 ? "0" : formatter.format(value))
}

function pixelNotation(magnitude: number) {
  return magnitude >= 1e6 || (magnitude > 0 && magnitude < 1e-4) ? "scientific" : "standard"
}

function formatMetric(value: number): string {
  return value.toLocaleString(undefined, {
    maximumSignificantDigits: 17,
    notation: pixelNotation(Math.abs(value)),
  })
}

function Metric({
  className,
  label,
  value,
}: {
  className?: string
  label: BandStatLabels[keyof BandStatLabels]
  value: number
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-0.5 px-2 py-3 sm:px-4", className)}>
      <span className="text-body-sm text-muted-foreground">{label}</span>
      <span className="mono tnum whitespace-nowrap text-lg font-medium text-foreground sm:text-2xl">
        {formatMetric(value)}
      </span>
    </div>
  )
}
