import { Shimmer } from "@/registry/ai-elements/shimmer"
import type { LocalizedDemoProps } from "./types"

export function AiShimmerOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  return (
    <div role="status" className="text-body-md">
      <Shimmer>{locale === "zh-CN" ? "正在检查图层几何…" : "Checking layer geometry…"}</Shimmer>
    </div>
  )
}
