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
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicSection: "基础警告对话框",
    destructiveSection: "危险操作确认",
    showDialog: "显示对话框",
    title: "确定要继续吗？",
    description: "此操作无法撤销，将永久删除你的账户及服务器上的相关数据。",
    cancel: "取消",
    continue: "继续",
    deleteChat: "删除会话",
    deleteTitle: "确定删除该会话？",
    deleteDescription: "这将永久删除该会话及其中的全部消息记录。",
    delete: "删除",
  },
  en: {
    basicSection: "Basic alert dialog",
    destructiveSection: "Destructive action",
    showDialog: "Show Dialog",
    title: "Are you absolutely sure?",
    description:
      "This action cannot be undone. This will permanently delete your account from our servers.",
    cancel: "Cancel",
    continue: "Continue",
    deleteChat: "Delete Chat",
    deleteTitle: "Delete chat?",
    deleteDescription: "This will permanently delete this chat conversation and its messages.",
    delete: "Delete",
  },
} as const

export function AlertDialogOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col items-start gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basicSection}
        </h4>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline" />}>
            {demoLabels.showDialog}
          </AlertDialogTrigger>
          <AlertDialogContent data-demo="alert-dialog-content">
            <AlertDialogHeader>
              <AlertDialogTitle>{demoLabels.title}</AlertDialogTitle>
              <AlertDialogDescription>{demoLabels.description}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{demoLabels.cancel}</AlertDialogCancel>
              <AlertDialogAction>{demoLabels.continue}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>

      <section className="flex flex-col items-start gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.destructiveSection}
        </h4>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            {demoLabels.deleteChat}
          </AlertDialogTrigger>
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>{demoLabels.deleteTitle}</AlertDialogTitle>
              <AlertDialogDescription>{demoLabels.deleteDescription}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="outline">{demoLabels.cancel}</AlertDialogCancel>
              <AlertDialogAction variant="destructive">{demoLabels.delete}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </div>
  )
}
