import { IconCalendar, IconLock } from "@tabler/icons-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { InputNumber } from "@/components/ui/input-number"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tag } from "@/components/ui/tag"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { inferAttrFieldKind } from "./infer-hint"
import type { AttrFieldKind, AttrFieldMeta } from "./types"

type CalendarModule = typeof import("@/components/ui/calendar")

const inputBase = "w-full"

type Resolved = {
  kind: AttrFieldKind
  isEnum: boolean
  readOnly: boolean
  unit?: string
  badge: string
}

function resolve(name: string, value: unknown, meta?: AttrFieldMeta): Resolved {
  const kind = meta?.kind ?? inferAttrFieldKind(name, value)
  const isEnum = !!meta?.enumOptions?.length
  const readOnly = meta?.readOnly ?? kind === "id"
  const unit = meta?.unit ?? (/_m2$/i.test(name) ? "m²" : undefined)
  const badge = isEnum
    ? "ENUM"
    : kind === "id"
      ? "ID"
      : kind === "date"
        ? "DATE"
        : kind === "number"
          ? "NUMBER"
          : "TEXT"
  return { kind, isEnum, readOnly, unit, badge }
}

function formatReadValue(kind: AttrFieldKind, value: unknown): string {
  if (value == null || value === "") return "—"
  if (kind === "date" && typeof value === "string") {
    return value.replace(/\//g, "-").slice(0, 10)
  }
  return String(value)
}

function toInputNumberValue(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null
  if (typeof value !== "string" || value.trim() === "") return null

  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function parseDateValue(value: string): Date | undefined {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return undefined

  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : undefined
}

function formatDateValue(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function DateEditField({
  name,
  value,
  onChange,
}: {
  name: string
  value: string
  onChange: (key: string, value: unknown) => void
}) {
  const [open, setOpen] = useState(false)
  const [calendar, setCalendar] = useState<CalendarModule | "loading" | "failed">()
  const popupRef = useRef<HTMLDivElement>(null)
  const openedByTouch = useRef(false)
  const selectedDate = parseDateValue(value)
  const loading = calendar === "loading"
  const Calendar = typeof calendar === "object" ? calendar.Calendar : undefined

  useEffect(() => {
    if (!open || !calendar || calendar === "loading" || openedByTouch.current) return
    const popup = popupRef.current
    if (popup && popup.ownerDocument.activeElement === popup) {
      popup
        .querySelector<HTMLElement>(
          'input[type="date"], button:not(:disabled):not([tabindex="-1"])',
        )
        ?.focus({ preventScroll: true })
    }
  }, [open, calendar])

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (nextOpen && (calendar === undefined || calendar === "failed")) {
      setCalendar("loading")
      void import("@/components/ui/calendar").then(setCalendar, () => setCalendar("failed"))
    }
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="field"
            size="default"
            aria-label={name}
            className={cn(inputBase, "justify-between")}
          >
            <span>{value || "—"}</span>
            <IconCalendar data-icon="inline-end" />
          </Button>
        }
      />
      <PopoverContent
        ref={popupRef}
        variant="flush"
        align="start"
        className={loading ? "grid h-64 w-52 place-items-center" : "w-auto"}
        aria-busy={loading || undefined}
        initialFocus={(interaction) => {
          openedByTouch.current = interaction === "touch"
          return openedByTouch.current ? popupRef.current : true
        }}
      >
        {loading && (
          <IconCalendar
            aria-hidden="true"
            className="size-5 text-muted-foreground motion-safe:animate-pulse"
          />
        )}
        {Calendar && (
          <Calendar
            mode="single"
            required
            selected={selectedDate}
            defaultMonth={selectedDate}
            onSelect={(date) => {
              onChange(name, formatDateValue(date))
              setOpen(false)
            }}
          />
        )}
        {calendar === "failed" && (
          <Input
            type="date"
            aria-label={name}
            value={selectedDate ? formatDateValue(selectedDate) : ""}
            onChange={(event) => {
              const nextValue = event.currentTarget.value
              if (nextValue) onChange(name, nextValue)
            }}
          />
        )}
      </PopoverContent>
    </Popover>
  )
}

function FieldHeader({
  name,
  badge,
  readOnly,
  primaryKeyLabel,
}: {
  name: string
  badge: string
  readOnly: boolean
  primaryKeyLabel: string
}) {
  return (
    <div className="mb-1 flex items-center gap-1.5">
      <span className="font-mono text-label-md uppercase text-muted-foreground">{name}</span>
      <Tag color="gray" size="sm">
        {badge}
      </Tag>
      {readOnly && <span className="flex-1" />}
      {readOnly && (
        <Tooltip>
          <TooltipTrigger render={<IconLock aria-label={primaryKeyLabel} size={11} />} />
          <TooltipContent>{primaryKeyLabel}</TooltipContent>
        </Tooltip>
      )}
    </div>
  )
}

export function ReadField({
  name,
  value,
  meta,
  primaryKeyLabel,
}: {
  name: string
  value: unknown
  meta?: AttrFieldMeta
  primaryKeyLabel: string
}) {
  const { kind, readOnly, unit, badge } = resolve(name, value, meta)
  const readValue = formatReadValue(kind, value)
  return (
    <div>
      <FieldHeader
        name={name}
        badge={badge}
        readOnly={readOnly}
        primaryKeyLabel={primaryKeyLabel}
      />
      {unit && value != null && value !== "" ? (
        <InputGroup>
          <InputGroupInput numeric={kind !== "text"} aria-label={name} disabled value={readValue} />
          <InputGroupAddon align="inline-end" disabled>
            <InputGroupText>{unit}</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      ) : (
        <Input numeric={kind !== "text"} aria-label={name} disabled value={readValue} />
      )}
    </div>
  )
}

export function EditField({
  name,
  value,
  meta,
  primaryKeyLabel,
  onChange,
}: {
  name: string
  value: unknown
  meta?: AttrFieldMeta
  primaryKeyLabel: string
  onChange: (key: string, value: unknown) => void
}) {
  const { kind, isEnum, readOnly, unit, badge } = resolve(name, value, meta)
  const strVal = String(value ?? "")
  const enumOptions = meta?.enumOptions ?? []
  const dateValue =
    kind === "date" && typeof value === "string" ? value.replace(/\//g, "-").slice(0, 10) : ""

  return (
    <div>
      <FieldHeader
        name={name}
        badge={badge}
        readOnly={readOnly}
        primaryKeyLabel={primaryKeyLabel}
      />
      {readOnly ? (
        <Input tone="muted" aria-label={name} className={inputBase} value={strVal} disabled />
      ) : isEnum ? (
        <Select value={strVal} onValueChange={(val) => onChange(name, val)}>
          <SelectTrigger aria-label={name} className={inputBase}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {enumOptions.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : kind === "date" ? (
        <DateEditField name={name} value={dateValue} onChange={onChange} />
      ) : kind === "number" ? (
        <InputNumber
          aria-label={name}
          unit={unit}
          value={toInputNumberValue(value)}
          onValueChange={(next) => onChange(name, next)}
        />
      ) : kind === "code" ? (
        <Input
          tone="code"
          aria-label={name}
          className={inputBase}
          value={strVal}
          maxLength={8}
          onChange={(e) => onChange(name, e.target.value)}
        />
      ) : (
        <Input
          aria-label={name}
          className={inputBase}
          value={strVal}
          onChange={(e) => onChange(name, e.target.value)}
        />
      )}
    </div>
  )
}
