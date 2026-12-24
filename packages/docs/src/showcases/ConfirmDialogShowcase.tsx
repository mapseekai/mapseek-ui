import { Button } from "@registry/ui/button"
import { ConfirmProvider, useConfirm } from "@registry/ui/confirm-dialog"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    initialResult: "尚未触发确认操作",
    deleteTitle: "删除图层",
    deleteDesc: "此操作将永久移除行政区划边界图层及其全部要素。",
    deleteConfirm: "删除",
    cancel: "取消",
    deleteConfirmed: "已确认删除",
    deleteCanceled: "已取消删除",
    saveTitle: "保存更改",
    saveDesc: "将当前样式编辑写入工程文件。",
    saveConfirm: "保存",
    discard: "放弃更改",
    saveConfirmed: "更改已保存",
    saveDiscarded: "已放弃更改",
    exportTitle: "导出数据集",
    exportDesc: "以 EPSG:4326 坐标系将当前图层导出为 GeoJSON，预计大小 2.4 MB。",
    exportConfirm: "导出",
    exportConfirmed: "数据集已导出",
    exportCanceled: "已取消导出",
    destructiveSection: "危险确认",
    defaultSection: "默认确认",
    resultSection: "执行结果",
  },
  en: {
    initialResult: "No confirmation yet",
    deleteTitle: "Delete layer",
    deleteDesc: "This permanently removes the Administrative Boundaries layer and its features.",
    deleteConfirm: "Delete",
    cancel: "Cancel",
    deleteConfirmed: "Delete confirmed",
    deleteCanceled: "Delete canceled",
    saveTitle: "Save changes",
    saveDesc: "Save the current style edits to the project file.",
    saveConfirm: "Save",
    discard: "Discard",
    saveConfirmed: "Changes saved",
    saveDiscarded: "Changes discarded",
    exportTitle: "Export dataset",
    exportDesc: "Export the active layer as GeoJSON in EPSG:4326. Estimated size: 2.4 MB.",
    exportConfirm: "Export",
    exportConfirmed: "Dataset exported",
    exportCanceled: "Export canceled",
    destructiveSection: "Destructive confirmation",
    defaultSection: "Default confirmations",
    resultSection: "Result",
  },
} as const

function ConfirmDialogActions({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const confirm = useConfirm()
  const [lastResult, setLastResult] = useState<string>(demoLabels.initialResult)

  async function confirmDelete(): Promise<void> {
    const confirmed = await confirm({
      title: demoLabels.deleteTitle,
      description: demoLabels.deleteDesc,
      variant: "destructive",
      confirmText: demoLabels.deleteConfirm,
      cancelText: demoLabels.cancel,
    })
    setLastResult(confirmed ? demoLabels.deleteConfirmed : demoLabels.deleteCanceled)
  }

  async function confirmSave(): Promise<void> {
    const confirmed = await confirm({
      title: demoLabels.saveTitle,
      description: demoLabels.saveDesc,
      confirmText: demoLabels.saveConfirm,
      cancelText: demoLabels.discard,
    })
    setLastResult(confirmed ? demoLabels.saveConfirmed : demoLabels.saveDiscarded)
  }

  async function confirmExport(): Promise<void> {
    const confirmed = await confirm({
      title: demoLabels.exportTitle,
      description: demoLabels.exportDesc,
      confirmText: demoLabels.exportConfirm,
      cancelText: demoLabels.cancel,
    })
    setLastResult(confirmed ? demoLabels.exportConfirmed : demoLabels.exportCanceled)
  }

  return (
    <div className="grid gap-8">
      <section className="space-y-3" data-demo="confirm-dialog-destructive">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.destructiveSection}
        </h4>
        <Button
          data-demo="confirm-dialog-delete-trigger"
          variant="destructive"
          onClick={confirmDelete}
        >
          {demoLabels.deleteTitle}
        </Button>
      </section>

      <section className="space-y-3" data-demo="confirm-dialog-default">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.defaultSection}
        </h4>
        <div className="flex flex-wrap gap-3">
          <Button data-demo="confirm-dialog-save-trigger" onClick={confirmSave}>
            {demoLabels.saveTitle}
          </Button>
          <Button
            data-demo="confirm-dialog-export-trigger"
            variant="outline"
            onClick={confirmExport}
          >
            {demoLabels.exportTitle}
          </Button>
        </div>
      </section>

      <section className="space-y-2" data-demo="confirm-dialog-result">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.resultSection}
        </h4>
        <p className="font-mono text-xs text-foreground" data-demo="confirm-dialog-status">
          {lastResult}
        </p>
      </section>
    </div>
  )
}

export function ConfirmDialogOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  return (
    <ConfirmProvider>
      <ConfirmDialogActions locale={locale} />
    </ConfirmProvider>
  )
}
