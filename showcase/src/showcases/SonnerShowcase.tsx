import { Button } from "@registry/ui/button"
import { Toaster, toast } from "@registry/ui/sonner"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    typesTitle: "通知类型",
    hint: "通知会在页面顶部弹出显示。",
    success: "成功",
    error: "错误",
    warning: "警告",
    info: "信息",
    default: "默认",
    successMsg: "数据集上传成功。",
    errorMsg: "上传失败：文件过大。",
    warningMsg: "检测到坐标系不一致。",
    infoMsg: "正在后台处理中。",
    defaultMsg: "默认通知消息。",
    richTitle: "描述与操作按钮",
    descriptionBtn: "带描述",
    actionBtn: "带操作",
    savedTitle: "图层已保存",
    savedDesc: "road_network.topojson · EPSG:4326",
    failedTitle: "上传失败",
    failedDesc: "文件大小超出 500 MB 上限。",
    retry: "重试",
    retryQueued: "已加入重试队列。",
  },
  en: {
    typesTitle: "Toast types",
    hint: "Toasts render at the top of the page.",
    success: "Success",
    error: "Error",
    warning: "Warning",
    info: "Info",
    default: "Default",
    successMsg: "Dataset uploaded successfully.",
    errorMsg: "Upload failed: file too large.",
    warningMsg: "CRS mismatch detected.",
    infoMsg: "Processing in background.",
    defaultMsg: "Default toast message.",
    richTitle: "Description and action",
    descriptionBtn: "Description",
    actionBtn: "Action",
    savedTitle: "Layer saved",
    savedDesc: "road_network.topojson · EPSG:4326",
    failedTitle: "Upload failed",
    failedDesc: "File size exceeds the 500 MB limit.",
    retry: "Retry",
    retryQueued: "Retry queued.",
  },
} as const

export function SonnerOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <>
      <Toaster />
      <div className="grid gap-8">
        <section className="space-y-3" data-demo="sonner-types">
          <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
            {demoLabels.typesTitle}
          </h4>
          <p className="text-xs text-muted-foreground">{demoLabels.hint}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              data-demo="sonner-success"
              variant="outline"
              size="sm"
              onClick={() => toast.success(demoLabels.successMsg)}
            >
              {demoLabels.success}
            </Button>
            <Button
              data-demo="sonner-error"
              variant="outline"
              size="sm"
              onClick={() => toast.error(demoLabels.errorMsg)}
            >
              {demoLabels.error}
            </Button>
            <Button
              data-demo="sonner-warning"
              variant="outline"
              size="sm"
              onClick={() => toast.warning(demoLabels.warningMsg)}
            >
              {demoLabels.warning}
            </Button>
            <Button
              data-demo="sonner-info"
              variant="outline"
              size="sm"
              onClick={() => toast.info(demoLabels.infoMsg)}
            >
              {demoLabels.info}
            </Button>
            <Button
              data-demo="sonner-default"
              variant="outline"
              size="sm"
              onClick={() => toast(demoLabels.defaultMsg)}
            >
              {demoLabels.default}
            </Button>
          </div>
        </section>

        <section className="space-y-3" data-demo="sonner-rich">
          <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
            {demoLabels.richTitle}
          </h4>
          <div className="flex flex-wrap gap-3">
            <Button
              data-demo="sonner-description"
              variant="outline"
              size="sm"
              onClick={() =>
                toast.success(demoLabels.savedTitle, {
                  description: demoLabels.savedDesc,
                })
              }
            >
              {demoLabels.descriptionBtn}
            </Button>
            <Button
              data-demo="sonner-action"
              variant="outline"
              size="sm"
              onClick={() =>
                toast.error(demoLabels.failedTitle, {
                  description: demoLabels.failedDesc,
                  action: {
                    label: demoLabels.retry,
                    onClick: () => toast.info(demoLabels.retryQueued),
                  },
                })
              }
            >
              {demoLabels.actionBtn}
            </Button>
          </div>
        </section>
      </div>
    </>
  )
}
