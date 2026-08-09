import type { Icon as TablerIcon } from "@tabler/icons-react"
import { ButtonRadioGroup, ButtonRadioGroupItem } from "@/components/ui/button-radio-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

export interface SegmentedOption<T extends string> {
  value: T
  label: React.ReactNode
  icon?: TablerIcon
  tip?: string
}

interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Render as an N-column grid (border-collapsed) instead of a flex row. */
  columns?: number
  /** Flex-row items fill equally (default true; ignored in grid mode). */
  grow?: boolean
  disabled?: boolean
  ariaLabel?: string
  buttonClassName?: string
  className?: string
}

/**
 * Border-collapsed segmented control. Row controls overlap adjacent borders
 * by 1px; grid controls draw top/left on the container and right/bottom on
 * each item, so every edge remains a single hairline.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  columns,
  grow = true,
  disabled,
  ariaLabel,
  buttonClassName,
  className,
}: SegmentedProps<T>) {
  const grid = columns != null
  return (
    <ButtonRadioGroup
      aria-label={ariaLabel}
      disabled={disabled}
      value={value}
      onValueChange={(next) => onChange(next as T)}
      size="xs"
      variant="soft"
      className={cn(
        grid && "grid",
        className,
      )}
      style={grid ? { gridTemplateColumns: `repeat(${columns}, 1fr)` } : undefined}
    >
      {options.map((opt) => {
        const Icon = opt.icon
        const item = (
          <ButtonRadioGroupItem
            key={opt.value}
            value={opt.value}
            disabled={disabled}
            className={cn(
              "min-w-0 font-mono text-body-sm",
              !grid && grow && "flex-1",
              buttonClassName,
            )}
          >
            {Icon && <Icon aria-hidden="true" data-icon="inline-start" />}
            {opt.label}
          </ButtonRadioGroupItem>
        )
        return opt.tip ? (
          <Tooltip key={opt.value}>
            <TooltipTrigger render={item} />
            <TooltipContent>{opt.tip}</TooltipContent>
          </Tooltip>
        ) : (
          item
        )
      })}
    </ButtonRadioGroup>
  )
}
