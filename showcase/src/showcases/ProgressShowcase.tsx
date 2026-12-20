import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@registry/ui/progress"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    determinate: "确定进度 (Determinate)",
    tones: "语义色调 (tone)",
    indeterminate: "不确定进度 (Indeterminate)",
    tileGen: "瓦片生成",
    defaultTone: "默认进度",
    warningTone: "存储接近上限",
    destructiveTone: "任务重试告警",
    analyzing: "正在分析数据集",
  },
  en: {
    determinate: "Determinate",
    tones: "Semantic tones (tone)",
    indeterminate: "Indeterminate",
    tileGen: "Tile generation",
    defaultTone: "Default progress",
    warningTone: "Storage near limit",
    destructiveTone: "Retry threshold warning",
    analyzing: "Analyzing dataset",
  },
}

export function ProgressOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.determinate}
        </h4>
        <div>
          <Progress value={68} data-demo="progress-determinate">
            <div className="flex w-full justify-between text-xs">
              <ProgressLabel>{demoLabels.tileGen}</ProgressLabel>
              <ProgressValue />
            </div>
          </Progress>
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.tones}
        </h4>
        <div className="flex flex-col gap-4">
          <Progress value={42} tone="default">
            <div className="flex w-full justify-between text-xs">
              <ProgressLabel>{demoLabels.defaultTone}</ProgressLabel>
              <ProgressValue />
            </div>
          </Progress>
          <Progress value={78} tone="warning">
            <div className="flex w-full justify-between text-xs">
              <ProgressLabel>{demoLabels.warningTone}</ProgressLabel>
              <ProgressValue />
            </div>
          </Progress>
          <Progress value={95} tone="destructive">
            <div className="flex w-full justify-between text-xs">
              <ProgressLabel>{demoLabels.destructiveTone}</ProgressLabel>
              <ProgressValue />
            </div>
          </Progress>
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.indeterminate}
        </h4>
        <div>
          <Progress value={null} data-demo="progress-indeterminate">
            <ProgressLabel>{demoLabels.analyzing}</ProgressLabel>
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
        </div>
      </section>
    </div>
  )
}
