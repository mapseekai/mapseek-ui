import {
  IconBookmark,
  IconColorSwatch,
  IconPalette,
  IconPlus,
  IconWaveSine,
  IconX,
  type Icon as TablerIcon,
} from "@tabler/icons-react"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ButtonRadioGroup, ButtonRadioGroupItem } from "@/components/ui/button-radio-group"
import { ColorInput } from "@/components/ui/color-input"
import { cn } from "@/lib/utils"
import { buildColormapGradient } from "./gradient"
import { DEFAULT_COLORMAP_PRESETS } from "./presets"
import type { ColormapColorSpace, ColormapInterpolation, CustomColormapEditorProps } from "./types"

const INTERPOLATIONS: ColormapInterpolation[] = ["linear", "step", "smooth"]
const COLOR_SPACES: ColormapColorSpace[] = ["oklch", "srgb", "hsl"]

function SectionHead({
  icon: Icon,
  title,
  trailing,
}: {
  icon: TablerIcon
  title: string
  trailing?: React.ReactNode
}) {
  return (
    <div
      data-slot="custom-colormap-section-heading"
      className="flex items-center gap-1.5 font-mono text-label-md uppercase text-muted-foreground"
    >
      <Icon aria-hidden="true" size={11} stroke={1.75} />
      <span>{title}</span>
      {trailing != null && (
        <span className="ml-auto text-[10px] tracking-normal normal-case">{trailing}</span>
      )}
    </div>
  )
}

/**
 * Controlled custom colormap editor: gradient preview, editable color
 * stops, interpolation + color-space, and preset import. Content only —
 * wrap in a Dialog (title/description/cancel/apply) on the consumer side.
 */
export function CustomColormapEditor({
  value,
  onChange,
  presets = DEFAULT_COLORMAP_PRESETS,
  labels,
  minStops = 2,
  disabled,
  className,
}: CustomColormapEditorProps) {
  const { stops } = value
  const stopIdPrefix = useId()
  const nextStopId = useRef(stops.length)
  const [stopIds, setStopIds] = useState(() => stops.map((_, index) => `${stopIdPrefix}-${index}`))
  useEffect(() => {
    const difference = stops.length - stopIds.length
    if (difference === 0) return
    if (difference < 0) {
      setStopIds((current) => current.slice(0, stops.length))
      return
    }
    const start = nextStopId.current
    nextStopId.current += difference
    const added = Array.from(
      { length: difference },
      (_, index) => `${stopIdPrefix}-${start + index}`,
    )
    setStopIds((current) => [...current, ...added])
  }, [stopIdPrefix, stopIds.length, stops.length])
  const set = (patch: Partial<typeof value>) => onChange({ ...value, ...patch })
  const canRemove = stops.length > minStops

  const updateStop = (i: number, color: string) =>
    set({ stops: stops.map((c, j) => (j === i ? color : c)) })
  const removeStop = (i: number) => {
    if (disabled || !canRemove) return
    setStopIds((current) => current.filter((id) => id !== current[i]))
    set({ stops: stops.filter((_, j) => j !== i) })
  }
  const addStop = () => {
    const id = `${stopIdPrefix}-${nextStopId.current}`
    nextStopId.current += 1
    setStopIds((current) => [...current, id])
    set({ stops: [...stops, stops[stops.length - 1] ?? "#888888"] })
  }
  const importPreset = (presetStops: string[]) => {
    const start = nextStopId.current
    nextStopId.current += presetStops.length
    setStopIds(presetStops.map((_, index) => `${stopIdPrefix}-${start + index}`))
    set({ stops: [...presetStops] })
  }

  return (
    <div className={cn("flex flex-col gap-3.5", className)}>
      {/* Preview */}
      <div
        data-slot="custom-colormap-editor-preview"
        aria-hidden="true"
        className="h-6 border border-border"
        style={{ background: buildColormapGradient(value) }}
      />

      {/* Stops */}
      <section className="flex flex-col gap-1.5 border border-border p-2">
        <SectionHead
          icon={IconPalette}
          title={labels.stops}
          trailing={`${stops.length} ${labels.stopsUnit}`}
        />
        <div className="flex flex-wrap items-center gap-1">
          {stops.map((color, i) => (
            <span key={stopIds[i] ?? color} className="group/stop relative size-7 shrink-0">
              <div className="size-7 [&_button]:size-7">
                <ColorInput
                  disabled={disabled}
                  mode="button"
                  value={color}
                  aria-label={`${labels.stops} ${i + 1}`}
                  swatchLabel={`${labels.stops} ${i + 1}`}
                  onTextChange={(nextColor) => updateStop(i, nextColor)}
                />
              </div>
              <Button
                size="icon-xs"
                variant="ghost"
                type="button"
                disabled={disabled || !canRemove}
                aria-label={labels.removeStop}
                title={labels.removeStop}
                onClick={() => removeStop(i)}
                className="absolute -top-2 left-1/2 size-6 -translate-x-1/2 border border-border bg-background p-0 text-muted-foreground hover:border-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                <IconX aria-hidden="true" />
              </Button>
            </span>
          ))}
          <Button
            disabled={disabled}
            variant="ghost"
            size="icon-sm"
            type="button"
            aria-label={labels.addStop}
            title={labels.addStop}
            onClick={addStop}
            className="grid size-7 shrink-0 place-items-center border border-dashed border-border-strong text-muted-foreground hover:border-primary hover:text-primary"
          >
            <IconPlus aria-hidden="true" stroke={1.75} />
          </Button>
        </div>
      </section>

      {/* Interpolation */}
      <section className="flex flex-col gap-1.5">
        <SectionHead icon={IconWaveSine} title={labels.interpolation} />
        <ButtonRadioGroup
          disabled={disabled}
          aria-label={labels.interpolation}
          size="xs"
          variant="soft"
          value={value.interpolation}
          onValueChange={(interpolation) =>
            set({ interpolation: interpolation as ColormapInterpolation })
          }
        >
          {INTERPOLATIONS.map((interpolation) => (
            <ButtonRadioGroupItem disabled={disabled} key={interpolation} value={interpolation}>
              {labels.interpolationModes[interpolation]}
            </ButtonRadioGroupItem>
          ))}
        </ButtonRadioGroup>
      </section>

      {/* Color space */}
      <section className="flex flex-col gap-1.5">
        <SectionHead
          icon={IconColorSwatch}
          title={labels.colorSpace}
          trailing={<span className="font-sans normal-case">{labels.colorSpaceHint}</span>}
        />
        <ButtonRadioGroup
          disabled={disabled}
          aria-label={labels.colorSpace}
          size="xs"
          variant="soft"
          value={value.colorSpace}
          onValueChange={(colorSpace) => set({ colorSpace: colorSpace as ColormapColorSpace })}
        >
          {COLOR_SPACES.map((colorSpace) => (
            <ButtonRadioGroupItem disabled={disabled} key={colorSpace} value={colorSpace}>
              {labels.colorSpaceModes[colorSpace]}
            </ButtonRadioGroupItem>
          ))}
        </ButtonRadioGroup>
      </section>

      {/* Presets */}
      <section className="flex flex-col gap-1.5">
        <SectionHead
          icon={IconBookmark}
          title={labels.importPreset}
          trailing={<span className="font-sans normal-case">{labels.importHint}</span>}
        />
        <div
          data-slot="custom-colormap-presets"
          className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        >
          {presets.map((p) => (
            <Button
              disabled={disabled}
              variant="outline"
              size="sm"
              key={p.id}
              type="button"
              onClick={() => importPreset(p.stops)}
              className="flex h-auto min-h-12 flex-col gap-1 p-1"
            >
              <span
                aria-hidden="true"
                className="h-4 w-full shrink-0"
                style={{
                  background: `linear-gradient(to right, ${p.stops.join(", ")})`,
                }}
              />
              <span className="min-w-0 whitespace-normal break-words text-center leading-tight">
                {p.name}
              </span>
            </Button>
          ))}
        </div>
      </section>
    </div>
  )
}
