import { Button } from "@registry/ui/button"
import { toast } from "@registry/ui/toast"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicSection: "基础提示",
    typesSection: "消息类型",
    showToast: "显示消息",
    eventCreated: "事件已创建",
    eventDesc: "12 月 3 日星期日 09:00",
    undo: "撤销",
    success: "成功",
    info: "信息",
    warning: "警告",
    error: "错误",
    loading: "加载中",
    successMsg: "操作已成功完成。",
    infoMsg: "正在后台同步数据。",
    warningMsg: "请注意检查当前配置。",
    errorMsg: "操作失败，请重试。",
    loadingMsg: "正在加载…",
  },
  en: {
    basicSection: "Basic toast",
    typesSection: "Toast types",
    showToast: "Show Toast",
    eventCreated: "Event created",
    eventDesc: "Sunday, December 3 at 9:00 AM",
    undo: "Undo",
    success: "Success",
    info: "Info",
    warning: "Warning",
    error: "Error",
    loading: "Loading",
    successMsg: "Operation completed successfully.",
    infoMsg: "Syncing data in the background.",
    warningMsg: "Please review your current settings.",
    errorMsg: "Operation failed. Please try again.",
    loadingMsg: "Loading…",
  },
} as const

export function ToastOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  function showToast() {
    const id = toast.add({
      title: demoLabels.eventCreated,
      description: demoLabels.eventDesc,
      actionProps: {
        children: demoLabels.undo,
        onClick() {
          toast.close(id)
        },
      },
    })
  }

  return (
    <div className="grid gap-8">
      <section className="flex flex-col items-start gap-3" data-demo="toast-rich">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basicSection}
        </h4>
        <Button data-demo="toast-action" variant="outline" onClick={showToast}>
          {demoLabels.showToast}
        </Button>
      </section>

      <section className="flex flex-col gap-3" data-demo="toast-types">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.typesSection}
        </h4>
        <div className="flex flex-wrap gap-2">
          <Button
            data-demo="toast-success"
            variant="outline"
            onClick={() => toast.add({ title: demoLabels.successMsg, type: "success" })}
          >
            {demoLabels.success}
          </Button>
          <Button
            data-demo="toast-info"
            variant="outline"
            onClick={() => toast.add({ title: demoLabels.infoMsg, type: "info" })}
          >
            {demoLabels.info}
          </Button>
          <Button
            data-demo="toast-warning"
            variant="outline"
            onClick={() => toast.add({ title: demoLabels.warningMsg, type: "warning" })}
          >
            {demoLabels.warning}
          </Button>
          <Button
            data-demo="toast-error"
            variant="outline"
            onClick={() => toast.add({ title: demoLabels.errorMsg, type: "error" })}
          >
            {demoLabels.error}
          </Button>
          <Button
            data-demo="toast-loading"
            variant="outline"
            onClick={() => toast.add({ title: demoLabels.loadingMsg, type: "loading", timeout: 0 })}
          >
            {demoLabels.loading}
          </Button>
        </div>
      </section>
    </div>
  )
}
