import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@registry/ui/command"
import {
  IconCalculator,
  IconCalendar,
  IconCreditCard,
  IconMoodSmile,
  IconSettings,
  IconUser,
} from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    placeholder: "输入命令或搜索...",
    empty: "未找到结果。",
    suggestions: "建议",
    calendar: "日历",
    emoji: "搜索表情",
    calculator: "计算器",
    settingsGroup: "设置",
    profile: "个人资料",
    billing: "账单",
    settings: "设置",
  },
  en: {
    placeholder: "Type a command or search...",
    empty: "No results found.",
    suggestions: "Suggestions",
    calendar: "Calendar",
    emoji: "Search Emoji",
    calculator: "Calculator",
    settingsGroup: "Settings",
    profile: "Profile",
    billing: "Billing",
    settings: "Settings",
  },
} as const

export function CommandOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <Command className="max-w-sm">
      <CommandInput placeholder={demoLabels.placeholder} />
      <CommandList>
        <CommandEmpty>{demoLabels.empty}</CommandEmpty>
        <CommandGroup heading={demoLabels.suggestions}>
          <CommandItem>
            <IconCalendar aria-hidden />
            <span>{demoLabels.calendar}</span>
          </CommandItem>
          <CommandItem>
            <IconMoodSmile aria-hidden />
            <span>{demoLabels.emoji}</span>
          </CommandItem>
          <CommandItem disabled>
            <IconCalculator aria-hidden />
            <span>{demoLabels.calculator}</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={demoLabels.settingsGroup}>
          <CommandItem>
            <IconUser aria-hidden />
            <span>{demoLabels.profile}</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconCreditCard aria-hidden />
            <span>{demoLabels.billing}</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconSettings aria-hidden />
            <span>{demoLabels.settings}</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
