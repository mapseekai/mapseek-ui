import { RadioGroup as RadioGroupPrimitive, Radio as RadioPrimitive } from "@base-ui/react"
import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { COLORMAP_GRADIENTS, NAMED_COLORMAPS } from "./colormaps"
import type { ColormapName } from "./types"

export interface ColormapPickerProps {
  ariaLabel: string
  value: ColormapName
  onChange: (next: ColormapName) => void
  /** Which colormaps to offer (default: all named + custom). */
  options?: ColormapName[]
  /** Label for the "custom" swatch. */
  customLabel: string
  /** Fired when the "custom" cell is chosen — open the editor here. */
  onEditCustom?: () => void
  columns?: number
  disabled?: boolean
  className?: string
}

/**
 * Grid of named scientific colormaps (viridis/magma/…) as gradient strips.
 * Standalone-reusable; also used inside RasterStylePanel.
 */
export function ColormapPicker({
  ariaLabel,
  value,
  onChange,
  options,
  customLabel,
  onEditCustom,
  columns = 4,
  disabled,
  className,
}: ColormapPickerProps) {
  const visibleOptions =
    options ?? (value === "custom" ? [...NAMED_COLORMAPS, "custom" as const] : NAMED_COLORMAPS)
  return (
    <RadioGroupPrimitive
      aria-label={ariaLabel}
      disabled={disabled}
      value={value}
      onValueChange={(next) => {
        const colormap = next as ColormapName
        onChange(colormap)
        if (colormap === "custom") onEditCustom?.()
      }}
      className={cn(
        "grid grid-cols-2 gap-1 sm:grid-cols-[repeat(var(--colormap-columns),minmax(0,1fr))]",
        className,
      )}
      style={{ "--colormap-columns": columns } as CSSProperties}
    >
      {visibleOptions.map((c) => {
        const active = c === value
        return (
          <RadioPrimitive.Root
            key={c}
            value={c}
            disabled={disabled}
            data-selected={active}
            className="group flex h-auto min-w-0 cursor-pointer flex-col gap-1 rounded-sm border border-transparent p-1 text-foreground outline-none transition-colors focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 data-checked:bg-selection-bg data-checked:text-primary data-checked:hover:bg-selection-bg data-checked:hover:text-primary disabled:pointer-events-none disabled:opacity-50"
          >
            <span
              aria-hidden="true"
              className="h-3.5 w-full rounded-sm border border-border group-data-checked:border-primary group-data-checked:ring-1 group-data-checked:ring-primary"
              style={{ background: COLORMAP_GRADIENTS[c] }}
            />
            <span className="min-w-0 whitespace-normal wrap-anywhere font-mono text-label-md lowercase text-muted-foreground group-data-checked:text-primary">
              {c === "custom" ? customLabel : c}
            </span>
          </RadioPrimitive.Root>
        )
      })}
    </RadioGroupPrimitive>
  )
}
