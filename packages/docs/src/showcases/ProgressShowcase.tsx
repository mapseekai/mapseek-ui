import { Progress, ProgressLabel, ProgressValue } from "@registry/ui/progress"
import { useEffect, useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicSection: "基础进度",
    labelSection: "带标签与数值",
    indeterminateSection: "不确定进度",
    uploadLabel: "上传进度",
    syncLabel: "同步数据中…",
  },
  en: {
    basicSection: "Basic progress",
    labelSection: "With label and value",
    indeterminateSection: "Indeterminate",
    uploadLabel: "Upload progress",
    syncLabel: "Syncing data…",
  },
} as const

export function ProgressOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [progress, setProgress] = useState(13)

  useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="grid w-full max-w-sm gap-8">
      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basicSection}
        </h4>
        <Progress value={progress} data-demo="progress-determinate" />
      </section>

      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.labelSection}
        </h4>
        <Progress value={56}>
          <ProgressLabel>{demoLabels.uploadLabel}</ProgressLabel>
          <ProgressValue />
        </Progress>
      </section>

      <section className="flex flex-col gap-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.indeterminateSection}
        </h4>
        <Progress value={null} data-demo="progress-indeterminate">
          <ProgressLabel>{demoLabels.syncLabel}</ProgressLabel>
        </Progress>
      </section>
    </div>
  )
}
