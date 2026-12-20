import { useState } from "react"
import {
  Confirmation,
  type ConfirmationDecision,
  type ConfirmationState,
} from "@/registry/ai-elements/confirmation"
import { Button } from "@/registry/ui/button"
import type { LocalizedDemoProps } from "./types"

export function AiConfirmationOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const [state, setState] = useState<ConfirmationState>({ status: "requested" })

  function decide(decision: ConfirmationDecision) {
    setState(decision === "approve" ? { status: "approved" } : { status: "denied" })
  }

  return (
    <div className="mx-auto grid w-full max-w-md gap-3">
      <Confirmation
        description={
          isChinese
            ? "助手请求将当前道路图层导出为 GeoJSON。"
            : "The assistant has requested to export the current road layer as GeoJSON."
        }
        labels={
          isChinese
            ? {
                approve: "允许导出",
                deny: "拒绝",
                requested: "等待审批",
                pending: "正在提交决定…",
                approved: "已允许",
                denied: "已拒绝",
                error: "提交失败，请重试。",
              }
            : { approve: "Approve export" }
        }
        onDecision={decide}
        state={state}
        title={isChinese ? "导出道路图层" : "Export road layer"}
      />
      {state.status !== "requested" && (
        <div className="flex justify-end">
          <Button
            onClick={() => {
              setState({ status: "requested" })
            }}
            size="sm"
            type="button"
            variant="outline"
          >
            {isChinese ? "重试示例" : "Reset example"}
          </Button>
        </div>
      )}
    </div>
  )
}
