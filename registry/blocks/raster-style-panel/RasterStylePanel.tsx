"use client"

import { type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ButtonRadioGroup, ButtonRadioGroupItem } from "@/components/ui/button-radio-group"
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { resolveLabels } from "@/lib/mapseek-labels"
import { ColormapPicker } from "./ColormapPicker"
import { DEFAULT_RASTER_STYLE_PANEL_LABELS } from "./defaults"
import { buildColormapGradient } from "./gradient"
import { NumberDraftInput } from "./NumberDraftInput"
import { isInDataRange, normalizeDataRange } from "./numeric-range"
import { Segmented } from "./Segmented"
import { StretchControl } from "./StretchControl"
import type {
  MosaicPixelSelection,
  RasterCustomColormap,
  RasterFormatValue,
  RasterSelector,
  RasterStylePanelProps,
  Resampling,
  TileSize,
} from "./types"

const RESAMPLINGS: Resampling[] = [
  "nearest",
  "bilinear",
  "cubic",
  "cubicspline",
  "lanczos",
  "average",
  "mode",
]
const TILE_SIZES: TileSize[] = [64, 128, 256, 512, 1024]
const FORMATS: RasterFormatValue[] = ["png", "webp", "jpeg"]
const NODATA_MODES = ["none", "custom", "nan", "inf", "-inf"] as const
type NoDataModeOption = (typeof NODATA_MODES)[number]
const MOSAIC_SELECTIONS: MosaicPixelSelection[] = ["first", "highest", "lowest", "mean", "median"]
const CHANNELS = ["red", "green", "blue"] as const
const DEFAULT_CHANNEL_LABEL = { red: "R", green: "G", blue: "B" } as const

function normalizeSelector(selector: RasterSelector): Extract<RasterSelector, { kind: "bands" }> {
  if (selector.kind === "bands") return selector
  const band = selector.assignments.red ?? selector.assignments.nir ?? 1
  return { kind: "bands", bands: [band], assignments: {} }
}

const labelCls = "sm:self-center"
const colorPattern = /^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/i

type DraftReporter = (key: string, valid: boolean | null) => void

interface RasterFieldProps {
  label: string
  controlId?: string
  disabled?: boolean
  children: ReactNode
}

function RasterField({ label, controlId, disabled, children }: RasterFieldProps) {
  if (controlId) {
    return (
      <Field
        data-disabled={disabled || undefined}
        className="grid grid-cols-1 sm:grid-cols-[72px_minmax(0,1fr)]"
      >
        <FieldLabel htmlFor={controlId} className={labelCls}>
          {label}
        </FieldLabel>
        <FieldContent className="min-w-0">{children}</FieldContent>
      </Field>
    )
  }

  return (
    <Field data-disabled={disabled || undefined} className="block">
      <FieldLegend variant="label" className="sr-only mb-0">
        {label}
      </FieldLegend>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[72px_minmax(0,1fr)]">
        <span
          aria-hidden="true"
          className="text-body-md-medium leading-snug text-foreground group-data-[disabled=true]/field:opacity-50 sm:pt-1"
        >
          {label}
        </span>
        <FieldContent className="min-w-0">{children}</FieldContent>
      </div>
    </Field>
  )
}

function useStableIds(count: number, prefix: string) {
  const scope = useId()
  return Array.from({ length: count }, (_, index) => `${scope}-${prefix}-${index}`)
}

function DraftInput({
  id,
  label,
  value,
  report,
  validate,
  errorMessage,
  disabled,
  onValid,
}: {
  id: string
  label: string
  value: string
  report: DraftReporter
  validate: (raw: string) => boolean
  errorMessage: string
  disabled?: boolean
  onValid: (raw: string) => void
}) {
  const [raw, setRaw] = useState(value)
  const [invalid, setInvalid] = useState(() => !validate(value))
  const errorId = `${useId()}-error`
  const reportRef = useRef(report)
  const validateRef = useRef(validate)
  useEffect(() => {
    reportRef.current = report
    validateRef.current = validate
  })
  useEffect(() => {
    setRaw(value)
    const valid = validateRef.current(value)
    setInvalid(!valid)
    reportRef.current(id, valid)
    return () => reportRef.current(id, null)
  }, [id, value])
  return (
    <Field data-disabled={disabled || undefined} data-invalid={invalid || undefined}>
      <Input
        id={id}
        aria-label={label}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        disabled={disabled}
        value={raw}
        onChange={(event) => {
          const next = event.target.value
          setRaw(next)
          const valid = validate(next)
          setInvalid(!valid)
          report(id, valid)
          if (valid) onValid(next)
        }}
      />
      {invalid ? <FieldError id={errorId}>{errorMessage}</FieldError> : null}
    </Field>
  )
}

function CustomColormapPreview({
  value,
  label,
  disabled,
  onEdit,
}: {
  value: RasterCustomColormap
  label: string
  disabled?: boolean
  onEdit?: () => void
}) {
  const gradient = buildColormapGradient({
    stops: value.entries.map((entry) => entry.color),
    interpolation: value.interpolation ?? "linear",
    colorSpace: value.colorSpace ?? "oklch",
  })
  const content = (
    <>
      <span
        className="h-3.5 w-full rounded-sm border border-primary ring-1 ring-primary"
        style={{ background: gradient }}
      />
      <span className="font-mono text-label-md text-primary">{label}</span>
    </>
  )

  if (!onEdit) {
    return (
      <div
        data-slot="custom-colormap-preview"
        className="flex h-auto flex-col gap-1 rounded-sm border border-transparent p-1"
      >
        {content}
      </div>
    )
  }

  return (
    <Button
      selected={true}
      aria-label={label}
      data-slot="custom-colormap-preview"
      variant="ghost"
      size="tile"
      type="button"
      disabled={disabled}
      onClick={onEdit}
      className="flex h-auto cursor-pointer flex-col text-left"
    >
      {content}
    </Button>
  )
}

function selectorComplete(selector: Extract<RasterSelector, { kind: "bands" }>) {
  return (
    selector.bands.length > 0 && selector.bands.every((band) => Number.isInteger(band) && band > 0)
  )
}

export function RasterStylePanel({
  value,
  onChange,
  onValidityChange,
  resetKey,
  bandCount = 1,
  labels,
  onEditCustomColormap,
  autoRange,
  dataRange,
  mosaic,
  disabled,
  className,
}: RasterStylePanelProps) {
  const resolvedLabels = resolveLabels(DEFAULT_RASTER_STYLE_PANEL_LABELS, labels)
  const normalizedDataRange = normalizeDataRange(dataRange)
  const drafts = useRef(new Map<string, boolean>())
  const [, refresh] = useState(0)
  const report = useCallback<DraftReporter>(
    (key, valid) => {
      if (valid === null) drafts.current.delete(key)
      else drafts.current.set(key, valid)
      const all = [...drafts.current.values()].every(Boolean)
      onValidityChange?.(all)
      refresh((x) => x + 1)
    },
    [onValidityChange],
  )
  const [selector, setSelector] = useState(() => normalizeSelector(value.selector))
  useEffect(() => {
    const next = normalizeSelector(value.selector)
    setSelector(next)
    report("selector", selectorComplete(next))
  }, [report, value.selector])
  const panelValue = value.selector.kind === "index" ? { ...value, selector } : value
  const assignments = selector.assignments
  const isRgb = CHANNELS.every((key) => assignments[key] !== undefined)
  const isSingleBand = !isRgb
  const selectorMode = isRgb ? "rgb" : "single"
  const bands = Array.from({ length: Math.max(1, bandCount) }, (_, i) => i + 1)
  const fieldIdPrefix = useId()
  const bandFieldId = `${fieldIdPrefix}-band`
  const nodataFieldId = `${fieldIdPrefix}-nodata`
  const resamplingFieldId = `${fieldIdPrefix}-resampling`
  const formatFieldId = `${fieldIdPrefix}-format`
  const tileSizeFieldId = `${fieldIdPrefix}-tile-size`
  const updateSelector = (next: Extract<RasterSelector, { kind: "bands" }>) => {
    setSelector(next)
    const valid = selectorComplete(next)
    report("selector", valid)
    if (valid) onChange({ ...panelValue, selector: next })
  }
  const selectBand = (
    id: string,
    label: string,
    selected: number | undefined,
    onSelect: (band: number) => void,
  ) => (
    <Select
      disabled={disabled}
      value={selected ? String(selected) : ""}
      onValueChange={(raw) => onSelect(Number(raw))}
    >
      <SelectTrigger id={id} aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {bands.map((band) => (
            <SelectItem key={band} value={String(band)}>
              {labels.band} {band}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
  const switchSelector = (mode: "single" | "rgb") => {
    if (mode === "rgb")
      return updateSelector({
        kind: "bands",
        bands: [1, Math.min(2, bandCount), Math.min(3, bandCount)],
        assignments: {
          red: 1,
          green: Math.min(2, bandCount),
          blue: Math.min(3, bandCount),
        },
      })
    updateSelector({
      kind: "bands",
      bands: [selector.bands[0]],
      assignments: {},
    })
  }
  const setColormap = (colormap: typeof value.colormap) => onChange({ ...panelValue, colormap })
  const custom = value.colormap.kind === "custom" ? value.colormap.value : null
  const editCustomColormap = () => {
    const next = custom ?? {
      entries: [
        { value: 0, color: "#000000" },
        { value: 1, color: "#ffffff" },
      ],
    }
    if (!custom) setColormap({ kind: "custom", value: next })
    onEditCustomColormap?.(next)
  }
  const customEntryIds = useStableIds(custom?.entries.length ?? 0, "custom-entry")
  const updateEntry = (index: number, patch: Partial<{ value: number; color: string }>) =>
    custom &&
    setColormap({
      kind: "custom",
      value: {
        ...custom,
        entries: custom.entries.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)),
      },
    })
  return (
    <FieldGroup density="compact" className={className}>
      {mosaic ? (
        <RasterField
          label={labels.mosaicSelection ?? resolvedLabels.mosaicSelection}
          disabled={disabled}
        >
          <Segmented
            disabled={disabled}
            ariaLabel={labels.mosaicSelection ?? resolvedLabels.mosaicSelection}
            className="flex-wrap"
            options={MOSAIC_SELECTIONS.map((selection) => ({
              value: selection,
              label:
                labels.mosaicSelectionModes?.[selection] ??
                resolvedLabels.mosaicSelectionModes[selection],
            }))}
            value={mosaic.pixelSelection}
            onChange={mosaic.onPixelSelectionChange}
          />
        </RasterField>
      ) : null}
      <RasterField label={labels.renderMode ?? resolvedLabels.renderMode} disabled={disabled}>
        <ButtonRadioGroup
          disabled={disabled}
          aria-label={labels.renderMode ?? resolvedLabels.renderMode}
          className="grid grid-cols-2"
          size="xs"
          variant="soft"
          value={selectorMode}
          onValueChange={(raw) => switchSelector(raw as "single" | "rgb")}
        >
          <ButtonRadioGroupItem
            disabled={disabled}
            value="single"
            className="min-w-0 whitespace-nowrap"
          >
            {labels.renderSingle ?? resolvedLabels.renderSingle}
          </ButtonRadioGroupItem>
          <ButtonRadioGroupItem
            disabled={disabled}
            value="rgb"
            className="min-w-0 whitespace-nowrap"
          >
            {labels.renderRgb ?? resolvedLabels.renderRgb}
          </ButtonRadioGroupItem>
        </ButtonRadioGroup>
      </RasterField>
      <RasterField
        label={labels.band}
        controlId={isRgb ? undefined : bandFieldId}
        disabled={disabled}
      >
        {isRgb ? (
          <div className="flex flex-col gap-1.5">
            {CHANNELS.map((key) => {
              const channelLabel = labels.channelLabels?.[key] ?? DEFAULT_CHANNEL_LABEL[key]
              return (
                <div key={key} className="grid grid-cols-[42px_minmax(0,1fr)] items-center gap-1">
                  <span className="font-mono text-[10px]">{channelLabel}</span>
                  {selectBand(
                    `${fieldIdPrefix}-${key}-band`,
                    `${channelLabel} ${labels.band}`,
                    assignments[key],
                    (band) => {
                      const next = { ...assignments, [key]: band }
                      const rgbBands = CHANNELS.map((channel) => next[channel]).filter(
                        (value): value is number => value !== undefined,
                      )
                      if (rgbBands.length !== CHANNELS.length) return
                      updateSelector({
                        kind: "bands",
                        bands: rgbBands,
                        assignments: next,
                      })
                    },
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          selectBand(bandFieldId, labels.band, selector.bands[0], (band) =>
            updateSelector({ kind: "bands", bands: [band], assignments: {} }),
          )
        )}
      </RasterField>
      {isSingleBand && (
        <RasterField label={labels.colormap} disabled={disabled}>
          <div className="flex min-w-0 flex-col gap-1">
            <ButtonRadioGroup
              disabled={disabled}
              aria-label={labels.colormap}
              className="grid grid-cols-3"
              size="xs"
              variant="soft"
              value={value.colormap.kind}
              onValueChange={(raw) => {
                const kind = raw as "none" | "named" | "custom"
                if (kind === "none") setColormap({ kind: "none" })
                else if (kind === "named") setColormap({ kind: "named", name: "viridis" })
                else editCustomColormap()
              }}
            >
              <ButtonRadioGroupItem
                disabled={disabled}
                value="none"
                className="min-w-0 whitespace-nowrap"
              >
                {resolvedLabels.colormapNone}
              </ButtonRadioGroupItem>
              <ButtonRadioGroupItem
                disabled={disabled}
                value="named"
                className="min-w-0 whitespace-nowrap"
              >
                {resolvedLabels.colormapNamed}
              </ButtonRadioGroupItem>
              <ButtonRadioGroupItem
                disabled={disabled}
                value="custom"
                className="min-w-0 whitespace-nowrap"
              >
                {resolvedLabels.colormapCustom}
              </ButtonRadioGroupItem>
            </ButtonRadioGroup>
            {value.colormap.kind === "named" ? (
              <ColormapPicker
                disabled={disabled}
                ariaLabel={labels.colormap}
                value={value.colormap.name}
                onChange={(name) => name !== "custom" && setColormap({ kind: "named", name })}
                customLabel={labels.customColormap}
              />
            ) : null}
            {custom ? (
              <CustomColormapPreview
                disabled={disabled}
                value={custom}
                label={resolvedLabels.colormapCustom}
                onEdit={onEditCustomColormap ? editCustomColormap : undefined}
              />
            ) : null}
            {custom && !onEditCustomColormap ? (
              <>
                {custom.entries.map((entry, index) => (
                  <div key={customEntryIds[index]} className="grid grid-cols-2 gap-1">
                    <NumberDraftInput
                      key={`value-${resetKey ?? "initial"}`}
                      id={`cmap-value-${index}`}
                      disabled={disabled}
                      label={resolvedLabels.colormapStopValue(index + 1)}
                      errorMessage={resolvedLabels.invalidNumber(
                        resolvedLabels.colormapStopValue(index + 1),
                      )}
                      decrementLabel={resolvedLabels.decrementValue(
                        resolvedLabels.colormapStopValue(index + 1),
                      )}
                      incrementLabel={resolvedLabels.incrementValue(
                        resolvedLabels.colormapStopValue(index + 1),
                      )}
                      value={entry.value}
                      report={report}
                      min={normalizedDataRange?.[0]}
                      max={normalizedDataRange?.[1]}
                      validate={(next) => isInDataRange(next, normalizedDataRange)}
                      onValid={(next) => updateEntry(index, { value: next })}
                    />
                    <DraftInput
                      key={`color-${resetKey ?? "initial"}`}
                      id={`cmap-color-${index}`}
                      disabled={disabled}
                      label={resolvedLabels.colormapStopColor(index + 1)}
                      errorMessage={resolvedLabels.invalidColor(
                        resolvedLabels.colormapStopColor(index + 1),
                      )}
                      value={entry.color}
                      report={report}
                      validate={(raw) => colorPattern.test(raw)}
                      onValid={(color) => updateEntry(index, { color })}
                    />
                  </div>
                ))}
                <div className="flex gap-1">
                  <Button
                    aria-label={resolvedLabels.addColormapStop}
                    disabled={disabled}
                    variant="outline"
                    size="sm"
                    type="button"
                    onClick={() =>
                      setColormap({
                        kind: "custom",
                        value: {
                          ...custom,
                          entries: [
                            ...custom.entries,
                            {
                              value: custom.entries[custom.entries.length - 1]?.value ?? 0,
                              color: "#ffffff",
                            },
                          ],
                        },
                      })
                    }
                  >
                    {resolvedLabels.addColormapStop}
                  </Button>
                  {custom.entries.length > 1 ? (
                    <Button
                      aria-label={resolvedLabels.removeColormapStop(custom.entries.length)}
                      disabled={disabled}
                      variant="outline"
                      size="sm"
                      type="button"
                      onClick={() =>
                        setColormap({
                          kind: "custom",
                          value: {
                            ...custom,
                            entries: custom.entries.slice(0, -1),
                          },
                        })
                      }
                    >
                      {resolvedLabels.removeColormapStop(custom.entries.length)}
                    </Button>
                  ) : null}
                </div>
                <DraftInput
                  key={`nodata-color-${resetKey ?? "initial"}`}
                  id="cmap-nodata"
                  disabled={disabled}
                  label={resolvedLabels.colormapNoDataColor}
                  errorMessage={resolvedLabels.invalidColor(resolvedLabels.colormapNoDataColor)}
                  value={custom.nodataColor ?? ""}
                  report={report}
                  validate={(raw) => raw === "" || colorPattern.test(raw)}
                  onValid={(color) =>
                    setColormap({
                      kind: "custom",
                      value: {
                        ...custom,
                        ...(color ? { nodataColor: color } : { nodataColor: undefined }),
                      },
                    })
                  }
                />
              </>
            ) : null}
          </div>
        </RasterField>
      )}
      <RasterField label={labels.stretch} disabled={disabled}>
        <StretchControl
          disabled={disabled}
          value={value.stretch ?? { mode: "minmax" }}
          onChange={(stretch) => onChange({ ...panelValue, stretch })}
          autoRange={autoRange}
          dataRange={normalizedDataRange}
          labels={{
            modes: labels.stretchModes,
            percentHint: labels.percentHint,
            sigmaHint: labels.sigmaHint,
            sigmaSuffix: labels.sigmaSuffix,
            auto: labels.auto,
            customMinimum: resolvedLabels.customStretchMinimum,
            customMaximum: resolvedLabels.customStretchMaximum,
            percentileLow: resolvedLabels.stretchPercentileLow,
            percentileHigh: resolvedLabels.stretchPercentileHigh,
            standardDeviation: resolvedLabels.stretchStandardDeviation,
            invalidNumber: resolvedLabels.invalidNumber,
            decrementValue: resolvedLabels.decrementValue,
            incrementValue: resolvedLabels.incrementValue,
          }}
          ariaLabel={labels.stretch}
          resetKey={resetKey}
          reportDraft={report}
          outputCount={selector.bands.length}
        />
      </RasterField>
      <RasterField label={labels.nodata} controlId={nodataFieldId} disabled={disabled}>
        <div className="flex flex-col gap-1.5">
          <Select
            disabled={disabled}
            value={(value.nodata?.kind ?? "none") as NoDataModeOption}
            onValueChange={(nextMode) => {
              const mode = nextMode as NoDataModeOption | null
              if (!mode || mode === "none") {
                onChange({ ...panelValue, nodata: undefined })
                return
              }
              if (mode === "custom") {
                onChange({
                  ...panelValue,
                  nodata: {
                    kind: "custom",
                    custom: value.nodata?.custom ?? labels.nodataRecommendations?.[0] ?? 0,
                  },
                })
                return
              }
              onChange({ ...panelValue, nodata: { kind: mode } })
            }}
          >
            <SelectTrigger id={nodataFieldId} aria-label={labels.nodata}>
              <SelectValue>
                {(mode: NoDataModeOption | null) =>
                  mode
                    ? (resolvedLabels.nodataModes?.[mode] ??
                      DEFAULT_RASTER_STYLE_PANEL_LABELS.nodataModes[mode])
                    : null
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {NODATA_MODES.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {resolvedLabels.nodataModes?.[mode] ??
                      DEFAULT_RASTER_STYLE_PANEL_LABELS.nodataModes[mode]}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          {value.nodata?.kind === "custom" ? (
            <NumberDraftInput
              key={`nodata-custom-${resetKey ?? "initial"}`}
              id={`${nodataFieldId}-custom`}
              disabled={disabled}
              label={resolvedLabels.customNoData}
              errorMessage={resolvedLabels.invalidNumber(resolvedLabels.customNoData)}
              decrementLabel={resolvedLabels.decrementValue(resolvedLabels.customNoData)}
              incrementLabel={resolvedLabels.incrementValue(resolvedLabels.customNoData)}
              value={value.nodata.custom ?? 0}
              report={report}
              onValid={(custom) =>
                onChange({
                  ...panelValue,
                  nodata: { kind: "custom", custom },
                })
              }
            />
          ) : null}
        </div>
      </RasterField>
      <RasterField label={labels.resampling} controlId={resamplingFieldId} disabled={disabled}>
        <Select
          disabled={disabled}
          value={value.resampling}
          onValueChange={(resampling) =>
            onChange({ ...panelValue, resampling: resampling as Resampling })
          }
        >
          <SelectTrigger id={resamplingFieldId} aria-label={labels.resampling}>
            <SelectValue>
              {(resampling: Resampling | null) =>
                resampling ? labels.resamplingModes[resampling] : null
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {RESAMPLINGS.map((resampling) => (
                <SelectItem key={resampling} value={resampling}>
                  {labels.resamplingModes[resampling]}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </RasterField>
      <RasterField label={labels.format} controlId={formatFieldId} disabled={disabled}>
        <Select
          disabled={disabled}
          value={value.format}
          onValueChange={(format) =>
            onChange({ ...panelValue, format: format as RasterFormatValue })
          }
        >
          <SelectTrigger id={formatFieldId} aria-label={labels.format}>
            <SelectValue>
              {(format: RasterFormatValue | null) => (format ? labels.formatModes[format] : null)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {FORMATS.map((format) => (
                <SelectItem key={format} value={format}>
                  {labels.formatModes[format]}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </RasterField>
      <RasterField label={labels.tileSize} controlId={tileSizeFieldId} disabled={disabled}>
        <Select
          disabled={disabled}
          value={String(value.tileSize)}
          onValueChange={(raw) => onChange({ ...panelValue, tileSize: Number(raw) as TileSize })}
        >
          <SelectTrigger id={tileSizeFieldId} aria-label={labels.tileSize}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {TILE_SIZES.map((tileSize) => (
                <SelectItem key={tileSize} value={String(tileSize)}>
                  {tileSize}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </RasterField>
    </FieldGroup>
  )
}
