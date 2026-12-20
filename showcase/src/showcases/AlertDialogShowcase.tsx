import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@registry/ui/alert-dialog"
import { Button } from "@registry/ui/button"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "确认对话框",
    trigger: "删除图层",
    title: "确认删除“boundaries-2026”？",
    description: "此操作将永久移除所选图层及其数据。",
    cancel: "取消",
    confirm: "删除",
  },
  en: {
    sectionTitle: "Confirmation dialog",
    trigger: "Delete layer",
    title: "Delete “boundaries-2026”?",
    description: "This action permanently removes the selected layer.",
    cancel: "Cancel",
    confirm: "Delete",
  },
} as const

export function AlertDialogOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive">{demoLabels.trigger}</Button>} />
        <AlertDialogContent data-demo="alert-dialog-content">
          <AlertDialogHeader>
            <AlertDialogTitle>{demoLabels.title}</AlertDialogTitle>
            <AlertDialogDescription>{demoLabels.description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{demoLabels.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">{demoLabels.confirm}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Section>
  )
}
