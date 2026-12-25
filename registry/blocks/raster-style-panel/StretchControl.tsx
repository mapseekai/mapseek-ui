"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ButtonRadioGroup, ButtonRadioGroupItem } from "@/components/ui/button-radio-group"
import { Field, FieldError } from "@/components/ui/field"
import { InputNumber } from "@/components/ui/input-number"
import { cn } from "@/lib/utils"
import { DEFAULT_RASTER_STYLE_PANEL_LABELS } from "./defaults"
import { NumberDraftInput } from "./NumberDraftInput"
import { isInDataRange, normalizeDataRange } from "./numeric-range"
import type { RasterDataRange, RasterStretch, StretchMode } from "./types"

const MODES: StretchMode[] = ["minmax", "percent", "stddev", "custom"]

type DraftPair = [number | null, number | null]

const toRangeValues = (ranges: [number, number][]): DraftPair[] =>
  ranges.map(([min, max]) => [min, max])

const isFinitePair = (pair: DraftPair): pair is [number, number] =>
  pair[0] !== null && pair[1] !== null && Number.isFinite(pair[0]) && Number.isFinite(pair[1])

const validateRangeValues = (ranges: DraftPair[], dataRange?: RasterDataRange) =>
  ranges.every(
    (pair) =>
      isFinitePair(pair) &&
      pair[0] < pair[1] &&
      isInDataRange(pair[0], dataRange) &&
      isInDataRange(pair[1], dataRange),
  )

const validatePercentValues = (pair: DraftPair) =>
  isFinitePair(pair) && pair[0] >= 0 && pair[0] < pair[1] && pair[1] <= 100

function useStableIds(count: number, prefix: string) {
  const scope = useId()
  return Array.from({ length: count }, (_, index) => `${scope}-${prefix}-${index}`)
}

export interface StretchControlLabels {
  modes: Record<StretchMode, string>
  percentHint: string
  sigmaHint: string
  sigmaSuffix: string
  auto: string
  customMinimum?: (position: number) => string
  customMaximum?: (position: number) => string
  percentileLow?: string
  percentileHigh?: string
  standardDeviation?: string
  invalidNumber?: (label: string) => string
  decrementValue?: (label: string) => string
  incrementValue?: (label: string) => string
}
export interface StretchControlProps {
  value: RasterStretch
  onChange: (next: RasterStretch) => void
  labels: StretchControlLabels
  disabled?: boolean
  autoRange?: [number, number]
  dataRange?: RasterDataRange
  outputCount?: number
  className?: string
  ariaLabel?: string
  resetKey?: string | number
  reportDraft?: (key: string, valid: boolean | null) => void
}

function CustomRangesDraft({
  value,
  outputCount,
  dataRange,
  labels,
  report,
  disabled,
  onValid,
}: {
  value: [number, number][]
  outputCount: number
  dataRange?: RasterDataRange
  labels: Pick<
    Required<StretchControlLabels>,
    "customMinimum" | "customMaximum" | "invalidNumber" | "decrementValue" | "incrementValue"
  >
  report?: StretchControlProps["reportDraft"]
  disabled?: boolean
  onValid: (value: [number, number][]) => void
}) {
  const [raw, setRaw] = useState(() => toRangeValues(value))
  const [invalid, setInvalid] = useState(
    () => !validateRangeValues(toRangeValues(value), dataRange),
  )
  const errorId = `${useId()}-error`
  const rawRef = useRef(raw)
  const reportRef = useRef(report)
  const onValidRef = useRef(onValid)
  const rangeIds = useStableIds(raw.length, "stretch-range")
  useEffect(() => {
    reportRef.current = report
    onValidRef.current = onValid
  })
  useEffect(() => {
    const next = toRangeValues(value)
    rawRef.current = next
    setRaw(next)
    const valid = validateRangeValues(next, dataRange)
    setInvalid(!valid)
    reportRef.current?.("stretch-custom", valid)
    return () => reportRef.current?.("stretch-custom", null)
  }, [dataRange, value])
  useEffect(() => {
    const previous = rawRef.current
    const next = previous.slice(0, outputCount)
    while (next.length < outputCount) next.push([null, null])
    rawRef.current = next
    setRaw(next)
    const valid = validateRangeValues(next, dataRange)
    setInvalid(!valid)
    reportRef.current?.("stretch-custom", valid)
    if (outputCount < previous.length && valid) {
      onValidRef.current(next.filter(isFinitePair))
    }
  }, [dataRange, outputCount])
  const update = (index: number, position: 0 | 1, next: number | null) => {
    const ranges = rawRef.current.map((range) => [...range] as DraftPair)
    ranges[index][position] = next
    rawRef.current = ranges
    setRaw(ranges)
    const valid = validateRangeValues(ranges, dataRange)
    setInvalid(!valid)
    report?.("stretch-custom", valid)
    if (valid) onValid(ranges.filter(isFinitePair))
  }
  return (
    <Field data-disabled={disabled || undefined} data-invalid={invalid || undefined}>
      <div className="flex flex-col gap-1">
        {raw.map((range, index) => (
          <div key={rangeIds[index]} className="grid grid-cols-2 gap-1">
            <InputNumber
              disabled={disabled}
              allowOutOfRange
              min={dataRange?.[0]}
              max={dataRange?.[1]}
              aria-label={labels.customMinimum(index + 1)}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? errorId : undefined}
              reserveControls
              decrementLabel={labels.decrementValue(labels.customMinimum(index + 1))}
              incrementLabel={labels.incrementValue(labels.customMinimum(index + 1))}
              value={range[0]}
              step="any"
              onValueChange={(next) => update(index, 0, next)}
            />
            <InputNumber
              disabled={disabled}
              allowOutOfRange
              min={dataRange?.[0]}
              max={dataRange?.[1]}
              aria-label={labels.customMaximum(index + 1)}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? errorId : undefined}
              reserveControls
              decrementLabel={labels.decrementValue(labels.customMaximum(index + 1))}
              incrementLabel={labels.incrementValue(labels.customMaximum(index + 1))}
              value={range[1]}
              step="any"
              onValueChange={(next) => update(index, 1, next)}
            />
          </div>
        ))}
      </div>
      {invalid ? (
        <FieldError id={errorId}>
          {labels.invalidNumber(
            `${labels.customMinimum(1)} / ${labels.customMaximum(Math.max(1, raw.length))}`,
          )}
        </FieldError>
      ) : null}
    </Field>
  )
}

function PercentDraft({
  value,
  labels,
  report,
  disabled,
  onValid,
}: {
  value: [number, number]
  labels: Pick<
    Required<StretchControlLabels>,
    "percentileLow" | "percentileHigh" | "invalidNumber" | "decrementValue" | "incrementValue"
  >
  report?: StretchControlProps["reportDraft"]
  disabled?: boolean
  onValid: (value: [number, number]) => void
}) {
  const [low, high] = value
  const [raw, setRaw] = useState<DraftPair>([value[0], value[1]])
  const [invalid, setInvalid] = useState(() => !validatePercentValues([value[0], value[1]]))
  const errorId = `${useId()}-error`
  const rawRef = useRef(raw)
  const reportRef = useRef(report)
  useEffect(() => {
    reportRef.current = report
  })
  useEffect(() => {
    const next: DraftPair = [low, high]
    rawRef.current = next
    setRaw(next)
    const valid = validatePercentValues(next)
    setInvalid(!valid)
    reportRef.current?.("stretch-percent", valid)
    return () => reportRef.current?.("stretch-percent", null)
  }, [high, low])
  const update = (position: 0 | 1, next: number | null) => {
    const pair: DraftPair = [...rawRef.current]
    pair[position] = next
    rawRef.current = pair
    setRaw(pair)
    const valid = validatePercentValues(pair)
    setInvalid(!valid)
    report?.("stretch-percent", valid)
    if (valid && isFinitePair(pair)) onValid(pair)
  }
  return (
    <Field data-disabled={disabled || undefined} data-invalid={invalid || undefined}>
      <div className="grid grid-cols-2 gap-1">
        <InputNumber
          disabled={disabled}
          allowOutOfRange
          min={0}
          max={100}
          aria-label={labels.percentileLow}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          reserveControls
          unit="%"
          decrementLabel={labels.decrementValue(labels.percentileLow)}
          incrementLabel={labels.incrementValue(labels.percentileLow)}
          value={raw[0]}
          step="any"
          onValueChange={(next) => update(0, next)}
        />
        <InputNumber
          disabled={disabled}
          allowOutOfRange
          min={0}
          max={100}
          aria-label={labels.percentileHigh}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          reserveControls
          unit="%"
          decrementLabel={labels.decrementValue(labels.percentileHigh)}
          incrementLabel={labels.incrementValue(labels.percentileHigh)}
          value={raw[1]}
          step="any"
          onValueChange={(next) => update(1, next)}
        />
      </div>
      {invalid ? (
        <FieldError id={errorId}>
          {labels.invalidNumber(`${labels.percentileLow} / ${labels.percentileHigh}`)}
        </FieldError>
      ) : null}
    </Field>
  )
}

export function StretchControl({
  value,
  onChange,
  labels,
  className,
  ariaLabel,
  resetKey,
  reportDraft,
  autoRange,
  dataRange,
  outputCount = 1,
  disabled,
}: StretchControlProps) {
  const mode = value.mode
  const percent = value.percent ?? [2, 98]
  const dataRangeMin = dataRange?.[0]
  const dataRangeMax = dataRange?.[1]
  const normalizedDataRange = useMemo(
    () =>
      dataRangeMin === undefined || dataRangeMax === undefined
        ? undefined
        : normalizeDataRange([dataRangeMin, dataRangeMax]),
    [dataRangeMin, dataRangeMax],
  )
  const autoMin = autoRange?.[0] ?? 0
  const autoMax = autoRange?.[1] ?? 1
  const defaultCustomRanges = useMemo<[number, number][]>(
    () => Array.from({ length: outputCount }, () => [autoMin, autoMax]),
    [outputCount, autoMin, autoMax],
  )
  const controlLabels = {
    customMinimum: labels.customMinimum ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.customStretchMinimum,
    customMaximum: labels.customMaximum ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.customStretchMaximum,
    percentileLow: labels.percentileLow ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.stretchPercentileLow,
    percentileHigh:
      labels.percentileHigh ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.stretchPercentileHigh,
    standardDeviation:
      labels.standardDeviation ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.stretchStandardDeviation,
    invalidNumber: labels.invalidNumber ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.invalidNumber,
    decrementValue: labels.decrementValue ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.decrementValue,
    incrementValue: labels.incrementValue ?? DEFAULT_RASTER_STYLE_PANEL_LABELS.incrementValue,
  }
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <ButtonRadioGroup
        disabled={disabled}
        aria-label={ariaLabel}
        className="grid grid-cols-2"
        size="xs"
        variant="soft"
        value={mode}
        onValueChange={(raw) => {
          const next = raw as StretchMode
          onChange(
            next === "percent"
              ? { mode: next, percent: [2, 98] }
              : next === "stddev"
                ? { mode: next, sigma: 2 }
                : next === "custom"
                  ? {
                      mode: next,
                      ranges: Array.from({ length: outputCount }, () => autoRange ?? [0, 1]),
                    }
                  : { mode: next },
          )
        }}
      >
        {MODES.map((item) => (
          <ButtonRadioGroupItem disabled={disabled} key={item} value={item} className="min-w-0">
            {labels.modes[item]}
          </ButtonRadioGroupItem>
        ))}
      </ButtonRadioGroup>
      {mode === "percent" ? (
        <PercentDraft
          disabled={disabled}
          key={`percent-${resetKey ?? "initial"}`}
          value={percent}
          labels={controlLabels}
          report={reportDraft}
          onValid={(next) => onChange({ ...value, mode: "percent", percent: next })}
        />
      ) : null}
      {mode === "stddev" ? (
        <NumberDraftInput
          id="stretch-sigma"
          disabled={disabled}
          key={`sigma-${resetKey ?? "initial"}`}
          label={controlLabels.standardDeviation}
          errorMessage={controlLabels.invalidNumber(controlLabels.standardDeviation)}
          decrementLabel={controlLabels.decrementValue(controlLabels.standardDeviation)}
          incrementLabel={controlLabels.incrementValue(controlLabels.standardDeviation)}
          value={value.sigma ?? 2}
          report={reportDraft}
          validate={(sigma) => sigma > 0}
          min={0}
          onValid={(sigma) => onChange({ ...value, mode: "stddev", sigma })}
        />
      ) : null}
      {mode === "custom" ? (
        <CustomRangesDraft
          disabled={disabled}
          key={`custom-${resetKey ?? "initial"}`}
          value={value.ranges ?? defaultCustomRanges}
          outputCount={outputCount}
          dataRange={normalizedDataRange}
          labels={controlLabels}
          report={reportDraft}
          onValid={(ranges) => onChange({ mode: "custom", ranges })}
        />
      ) : null}
    </div>
  )
}
