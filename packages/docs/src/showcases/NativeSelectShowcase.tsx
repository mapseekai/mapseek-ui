import { NativeSelect, NativeSelectOption } from "@registry/ui/native-select"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    placeholder: "选择状态",
    todo: "待办",
    inProgress: "进行中",
    done: "已完成",
    cancelled: "已取消",
  },
  en: {
    placeholder: "Select status",
    todo: "Todo",
    inProgress: "In Progress",
    done: "Done",
    cancelled: "Cancelled",
  },
} as const

export function NativeSelectOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <NativeSelect aria-label={demoLabels.placeholder}>
      <NativeSelectOption value="">{demoLabels.placeholder}</NativeSelectOption>
      <NativeSelectOption value="todo">{demoLabels.todo}</NativeSelectOption>
      <NativeSelectOption value="in-progress">{demoLabels.inProgress}</NativeSelectOption>
      <NativeSelectOption value="done">{demoLabels.done}</NativeSelectOption>
      <NativeSelectOption value="cancelled">{demoLabels.cancelled}</NativeSelectOption>
    </NativeSelect>
  )
}
