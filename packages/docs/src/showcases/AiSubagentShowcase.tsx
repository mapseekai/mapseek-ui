import {
  Subagent,
  SubagentDetails,
  SubagentHeader,
  SubagentResult,
  SubagentRow,
} from "@/registry/ai-elements/subagent"
import type { LocalizedDemoProps } from "./types"

const steps = [
  {
    command: "grep -rn cacheKey scripts",
    stdout: "scripts/optimize-images.ts:14:  const cacheKey = process.env.COMMIT_SHA",
  },
  {
    command: "sed -n 13,15p scripts/optimize-images.ts",
    stdout:
      'const cacheDir = ".next/cache/images"\nconst cacheKey = process.env.COMMIT_SHA\nconst cached = await restoreCache(cacheDir, cacheKey)',
  },
  {
    command: "ls public/images | wc -l",
    stdout: "1240",
  },
]

export function AiSubagentOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const copy =
    locale === "zh-CN"
      ? {
          title: "研究子代理：排查每次部署重复优化图片的原因",
          status: "已完成",
          result:
            "缓存键使用了 commit SHA，因此每次部署都会未命中缓存并重新优化全部 1,240 张图片。建议改为基于 public/images 内容哈希生成缓存键。",
        }
      : {
          title: "Research agent: Find out why image optimization reruns on every deploy",
          status: "Completed",
          result:
            "The cache is keyed on the commit SHA, so every deploy misses it and optimizes all 1,240 images again. Key the cache on a hash of public/images instead.",
        }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Subagent defaultOpen status="completed">
        <SubagentHeader status="completed" statusLabel={copy.status} title={copy.title} />
        <SubagentDetails>
          {steps.map((step) => (
            <SubagentRow key={step.command} status="completed" title={`Ran ${step.command}`}>
              <pre className="whitespace-pre-wrap">{step.stdout}</pre>
            </SubagentRow>
          ))}
          <SubagentResult>{copy.result}</SubagentResult>
        </SubagentDetails>
      </Subagent>
    </div>
  )
}
