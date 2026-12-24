import { Button } from "@registry/ui/button"
import { ButtonGroup } from "@registry/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@registry/ui/dropdown-menu"
import {
  IconArchive,
  IconArrowLeft,
  IconCalendarPlus,
  IconClock,
  IconDots,
  IconFilter,
  IconMailCheck,
  IconTag,
  IconTrash,
} from "@tabler/icons-react"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    goBack: "返回",
    archive: "归档",
    report: "举报",
    snooze: "延后",
    moreOptions: "更多操作",
    markRead: "标为已读",
    snoozeItem: "稍后提醒",
    addCalendar: "添加到日历",
    createFilter: "添加到筛选列表",
    labelAs: "标记为",
    personal: "个人",
    work: "工作",
    other: "其他",
    delete: "删除",
  },
  en: {
    goBack: "Go Back",
    archive: "Archive",
    report: "Report",
    snooze: "Snooze",
    moreOptions: "More Options",
    markRead: "Mark as Read",
    snoozeItem: "Snooze",
    addCalendar: "Add to Calendar",
    createFilter: "Add to List",
    labelAs: "Label As",
    personal: "Personal",
    work: "Work",
    other: "Other",
    delete: "Delete",
  },
} as const

export function ButtonGroupOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [label, setLabel] = useState("personal")

  return (
    <ButtonGroup>
      <ButtonGroup className="hidden sm:flex">
        <Button variant="outline" size="icon" aria-label={demoLabels.goBack}>
          <IconArrowLeft aria-hidden />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">{demoLabels.archive}</Button>
        <Button variant="outline">{demoLabels.report}</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">{demoLabels.snooze}</Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" size="icon" aria-label={demoLabels.moreOptions} />}
          >
            <IconDots aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconMailCheck aria-hidden />
                {demoLabels.markRead}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconArchive aria-hidden />
                {demoLabels.archive}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconClock aria-hidden />
                {demoLabels.snoozeItem}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconCalendarPlus aria-hidden />
                {demoLabels.addCalendar}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconFilter aria-hidden />
                {demoLabels.createFilter}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <IconTag aria-hidden />
                  {demoLabels.labelAs}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup value={label} onValueChange={setLabel}>
                    <DropdownMenuRadioItem value="personal">
                      {demoLabels.personal}
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="work">{demoLabels.work}</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="other">{demoLabels.other}</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive">
                <IconTrash aria-hidden />
                {demoLabels.delete}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </ButtonGroup>
  )
}
