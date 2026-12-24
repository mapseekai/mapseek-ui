import { Button } from "@registry/ui/button"
import { Calendar } from "@registry/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@registry/ui/popover"
import { IconChevronDown } from "@tabler/icons-react"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    singleSection: "基础日历",
    pickerSection: "日期选择器 (Popover)",
    pickDate: "选择日期",
    selected: (text: string) => `已选日期：${text}`,
  },
  en: {
    singleSection: "Single Calendar",
    pickerSection: "Date Picker (Popover)",
    pickDate: "Pick a date",
    selected: (text: string) => `Selected: ${text}`,
  },
} as const

export function CalendarOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 22))
  const [pickerDate, setPickerDate] = useState<Date | undefined>(undefined)

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.singleSection}
        </h4>
        <div className="w-fit rounded-lg border border-border bg-card">
          <Calendar mode="single" selected={date} onSelect={setDate} captionLayout="dropdown" />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.pickerSection}
        </h4>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                tone={pickerDate ? "default" : "muted"}
                variant="date"
                size="sm"
                className="w-56 justify-start"
              />
            }
          >
            <span>{pickerDate ? pickerDate.toLocaleDateString(locale) : demoLabels.pickDate}</span>
            <IconChevronDown aria-hidden data-icon="inline-end" className="ml-auto" />
          </PopoverTrigger>
          <PopoverContent variant="flush" align="start" className="w-auto">
            <Calendar mode="single" selected={pickerDate} onSelect={setPickerDate} />
          </PopoverContent>
        </Popover>
      </section>
    </div>
  )
}
