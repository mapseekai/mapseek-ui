"use client"

import { IconCheck, IconChevronDown, type Icon as TablerIcon } from "@tabler/icons-react"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { resolveLabels } from "@/lib/mapseek-labels"
import { cn } from "@/lib/utils"
import { DEFAULT_SPLIT_TOOL_PICKER_LABELS } from "./defaults"
import type { SplitToolPickerLabels } from "./labels"

export type SplitToolActionSource = "primary" | "menu"

export type SplitToolItem = {
  id: string
  icon: TablerIcon
  label: string
  hint?: string
  description?: string
}

export type SplitToolPickerProps = {
  items: SplitToolItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onAction?: (value: string, source: SplitToolActionSource) => void
  active?: boolean
  disabled?: boolean
  label?: string
  labels?: Partial<SplitToolPickerLabels>
  className?: string
  contentClassName?: string
}

function SplitToolPicker({
  items,
  value,
  defaultValue,
  onValueChange,
  onAction,
  active = true,
  disabled = false,
  label,
  labels: labelsProp,
  className,
  contentClassName,
}: SplitToolPickerProps) {
  const labels = resolveLabels(DEFAULT_SPLIT_TOOL_PICKER_LABELS, labelsProp)
  const resolvedLabel = label ?? labels.tool
  const [open, setOpen] = React.useState(false)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue ?? items[0]?.id ?? "",
  )
  const selectedValue = value ?? uncontrolledValue
  const selectedItem = items.find((item) => item.id === selectedValue) ?? items[0]

  const commitValue = (next: string, source: SplitToolActionSource) => {
    if (value === undefined) setUncontrolledValue(next)
    onValueChange?.(next)
    onAction?.(next, source)
  }

  if (!selectedItem) return null

  const SelectedIcon = selectedItem.icon

  return (
    <div data-slot="split-tool-picker" className={cn("inline-flex items-center", className)}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              selected={active}
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              aria-label={selectedItem.label}
              aria-pressed={active}
              onClick={() => commitValue(selectedItem.id, "primary")}
              className={"size-8"}
              data-active={active ? "true" : undefined}
            >
              <SelectedIcon />
            </Button>
          }
        />
        <TooltipContent side="bottom">
          {selectedItem.label}
          {selectedItem.hint ? ` · ${selectedItem.hint}` : ""}
        </TooltipContent>
      </Tooltip>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              tone="muted"
              type="button"
              variant="ghost"
              size="icon-xs"
              disabled={disabled}
              aria-label={`${resolvedLabel}${labels.menu}`}
              className={"h-8 w-4.5"}
            >
              <IconChevronDown stroke={2.25} />
            </Button>
          }
        />
        <PopoverContent
          variant="flush"
          side="bottom"
          align="start"
          sideOffset={4}
          className={cn("w-47.5", contentClassName)}
        >
          <div className="px-3 pt-2 pb-1 text-label-sm leading-none text-muted-foreground uppercase">
            {resolvedLabel}
          </div>
          <div role="listbox" aria-label={resolvedLabel} className="flex flex-col gap-1 p-1.5">
            {items.map((item) => {
              const Icon = item.icon
              const selected = item.id === selectedItem.id
              return (
                <Button
                  selected={selected}
                  variant="ghost"
                  size="menu"
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    commitValue(item.id, "menu")
                    setOpen(false)
                  }}
                  className={
                    "flex h-auto w-full cursor-pointer items-start justify-start text-left"
                  }
                >
                  <Icon
                    data-icon="inline-start"
                    stroke={1.75}
                    className={cn(
                      "mt-0.5 shrink-0",
                      selected ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-body-md-medium leading-none">
                      {item.label}
                    </span>
                    {item.description ? (
                      <span className="mt-1 block truncate text-body-sm leading-none text-muted-foreground">
                        {item.description}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 flex shrink-0 items-center gap-1.5">
                    {item.hint ? (
                      <span className="font-mono text-label-md text-muted-foreground">
                        {item.hint}
                      </span>
                    ) : null}
                    <IconCheck
                      aria-hidden="true"
                      size={14}
                      stroke={2}
                      className={cn(
                        "shrink-0 text-primary transition-opacity motion-reduce:transition-none",
                        selected ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </span>
                </Button>
              )
            })}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { SplitToolPicker }
