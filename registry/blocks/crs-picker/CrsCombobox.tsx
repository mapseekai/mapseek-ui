"use client"

import { IconMap2, IconWorld, type Icon as TablerIcon } from "@tabler/icons-react"
import * as React from "react"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/components/ui/combobox"
import { resolveLabels } from "@/lib/mapseek-labels"
import { cn } from "@/lib/utils"

import { buildExtendedCrsList } from "./built-in-crs"
import { DEFAULT_CRS_COMBOBOX_LABELS } from "./defaults"
import type { CrsComboboxLabels } from "./labels"
import type { CrsItem } from "./types"

export interface CrsComboboxProps {
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (epsg: string | null) => void
  extraItems?: CrsItem[]
  disabled?: boolean
  className?: string
  labels?: Partial<CrsComboboxLabels>
}

export type { CrsComboboxLabels }
export { DEFAULT_CRS_COMBOBOX_LABELS }

function matchesCrs(item: CrsItem, query: string) {
  const normalizedQuery = query.trim().toLowerCase()

  return (
    normalizedQuery.length === 0 ||
    item.name.toLowerCase().includes(normalizedQuery) ||
    item.epsg.toLowerCase().includes(normalizedQuery)
  )
}

function CrsOption({ item }: { item: CrsItem }) {
  return (
    <ComboboxItem value={item} aria-label={`${item.epsg}, ${item.name}`}>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-body-md-strong leading-snug text-foreground">
          {item.epsg}
        </span>
        <span
          className="mt-0.5 block truncate text-body-sm leading-snug text-muted-foreground"
          title={item.name}
        >
          {item.name}
        </span>
      </span>
    </ComboboxItem>
  )
}

function CrsGroup({
  items,
  label,
  icon: Icon,
}: {
  items: CrsItem[]
  label: string
  icon: TablerIcon
}) {
  return (
    <ComboboxGroup>
      <ComboboxLabel className="flex items-center">
        <Icon aria-hidden="true" className="shrink-0" size={12} stroke={1.75} />
        <span>{label}</span>
      </ComboboxLabel>
      {items.map((item) => (
        <CrsOption key={item.epsg} item={item} />
      ))}
    </ComboboxGroup>
  )
}

export function CrsCombobox({
  value: valueProp,
  defaultValue,
  onValueChange,
  extraItems,
  disabled,
  className,
  labels: labelsProp,
}: CrsComboboxProps) {
  const labels = resolveLabels(DEFAULT_CRS_COMBOBOX_LABELS, labelsProp)
  const [uncontrolledValue, setUncontrolledValue] = React.useState<string | null>(
    defaultValue ?? null,
  )
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const isControlled = valueProp !== undefined
  const selectedEpsg = isControlled ? (valueProp ?? null) : uncontrolledValue
  const items = buildExtendedCrsList(extraItems)
  const selectedItem = items.find((item) => item.epsg === selectedEpsg) ?? null
  const filteredItems = items.filter((item) => matchesCrs(item, query))
  const geographicItems = filteredItems.filter((item) => item.kind === "geographic")
  const projectedItems = filteredItems.filter((item) => item.kind === "projected")

  function handleValueChange(item: CrsItem | null) {
    const nextValue = item?.epsg ?? null

    if (!isControlled) setUncontrolledValue(nextValue)
    onValueChange?.(nextValue)
  }

  return (
    <Combobox<CrsItem>
      value={selectedItem}
      onValueChange={handleValueChange}
      open={open}
      inputValue={open ? query : (selectedItem?.epsg ?? "")}
      onInputValueChange={(inputValue, eventDetails) => {
        if (eventDetails.reason === "input-change" || eventDetails.reason === "input-clear") {
          setQuery(inputValue)
        }
      }}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        setQuery("")
      }}
      itemToStringLabel={(item) => item.epsg}
      itemToStringValue={(item) => item.epsg}
      isItemEqualToValue={(left, right) => left.epsg === right.epsg}
      autoHighlight
      disabled={disabled}
    >
      <ComboboxInput
        aria-label={labels.inputLabel}
        placeholder={labels.searchPlaceholder}
        className={cn("w-[calc(100%-4px)] max-w-xs", className)}
        disabled={disabled}
        showClear={selectedEpsg !== null}
      />
      <ComboboxContent>
        <ComboboxEmpty>{labels.noResults}</ComboboxEmpty>
        <ComboboxList>
          {geographicItems.length > 0 && (
            <CrsGroup items={geographicItems} label={labels.geographic} icon={IconWorld} />
          )}
          {projectedItems.length > 0 && (
            <CrsGroup items={projectedItems} label={labels.projected} icon={IconMap2} />
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
