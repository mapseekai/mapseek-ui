import {
  Context,
  ContextCacheUsage,
  ContextContent,
  ContextContentBody,
  ContextContentFooter,
  ContextContentHeader,
  ContextInputUsage,
  ContextOutputUsage,
  ContextReasoningUsage,
  ContextTrigger,
} from "@/registry/ai-elements/context"
import type { LocalizedDemoProps } from "./types"

export function AiContextOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const labels =
    locale === "zh-CN"
      ? { input: "输入", output: "输出", reasoning: "推理", cache: "缓存", total: "总成本" }
      : {
          input: "Input",
          output: "Output",
          reasoning: "Reasoning",
          cache: "Cache",
          total: "Total cost",
        }

  return (
    <div className="flex items-center justify-center p-8">
      <Context
        costUsd={0.04}
        maxTokens={128_000}
        modelId="openai:gpt-5"
        usage={{
          cachedInputTokens: 0,
          inputTokens: 32_000,
          outputTokens: 8000,
          reasoningTokens: 0,
          totalTokens: 40_000,
        }}
        usedTokens={40_000}
      >
        <ContextTrigger />
        <ContextContent>
          <ContextContentHeader />
          <ContextContentBody>
            <ContextInputUsage costText="$0.02" label={labels.input} />
            <ContextOutputUsage costText="$0.02" label={labels.output} />
            <ContextReasoningUsage label={labels.reasoning} />
            <ContextCacheUsage label={labels.cache} />
          </ContextContentBody>
          <ContextContentFooter label={labels.total} />
        </ContextContent>
      </Context>
    </div>
  )
}
