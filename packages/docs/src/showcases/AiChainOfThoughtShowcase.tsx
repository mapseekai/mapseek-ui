import { IconPhoto, IconSearch } from "@tabler/icons-react"
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResult,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
} from "@/registry/ai-elements/chain-of-thought"
import type { LocalizedDemoProps } from "./types"

export function AiChainOfThoughtOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const copy =
    locale === "zh-CN"
      ? {
          header: "思考过程",
          step1: "搜索 Hayden Bleasel 的个人资料",
          step1Desc: "正在检索公开文档和项目主页。",
          step2: "查看个人头像与公开照片",
          step3: "整理结果并总结回答",
        }
      : {
          header: "Chain of Thought",
          step1: "Searching for profiles for Hayden Bleasel",
          step1Desc: "Looking through public docs and project homepages.",
          step2: "Reviewing profile photo results",
          step3: "Summarizing findings for the reply",
        }

  return (
    <div className="mx-auto w-full max-w-xl rounded-lg border border-border bg-card p-4">
      <ChainOfThought defaultOpen>
        <ChainOfThoughtHeader>{copy.header}</ChainOfThoughtHeader>
        <ChainOfThoughtContent>
          <ChainOfThoughtStep
            description={copy.step1Desc}
            icon={IconSearch}
            label={copy.step1}
            status="complete"
          >
            <ChainOfThoughtSearchResults>
              {["www.haydenbleasel.com", "github.com/haydenbleasel", "x.com/haydenbleasel"].map(
                (website) => (
                  <ChainOfThoughtSearchResult key={website}>{website}</ChainOfThoughtSearchResult>
                ),
              )}
            </ChainOfThoughtSearchResults>
          </ChainOfThoughtStep>

          <ChainOfThoughtStep icon={IconPhoto} label={copy.step2} status="complete" />

          <ChainOfThoughtStep label={copy.step3} status="active" />
        </ChainOfThoughtContent>
      </ChainOfThought>
    </div>
  )
}
