import { useState } from "react"
import {
  Question,
  type QuestionProps,
  type QuestionResponse,
} from "@/registry/ai-elements/question"
import { Button } from "@/registry/ui/button"
import type { LocalizedDemoProps } from "./types"

export function AiQuestionOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const [selectionMode, setSelectionMode] = useState<QuestionProps["selectionMode"]>("multiple")
  const [response, setResponse] = useState<QuestionResponse>()
  const options = [
    { value: "name", label: isChinese ? "道路名称" : "Road name" },
    { value: "length", label: isChinese ? "道路长度" : "Road length" },
    { value: "district", label: isChinese ? "所属行政区" : "District" },
  ]
  const answerLabels = options
    .filter((option) => response?.selectedValues.includes(option.value))
    .map((option) => option.label)
  const summary = [...answerLabels, response?.text].filter(Boolean).join(isChinese ? "、" : ", ")

  return (
    <div className="mx-auto grid w-full max-w-md gap-3">
      <fieldset
        className="flex min-w-0 flex-wrap gap-1.5"
        aria-label={isChinese ? "选择方式" : "Selection mode"}
      >
        <Button
          aria-pressed={selectionMode === "single"}
          onClick={() => {
            setSelectionMode("single")
          }}
          selected={selectionMode === "single"}
          size="sm"
          type="button"
          variant="outline"
        >
          {isChinese ? "单选" : "Single choice"}
        </Button>
        <Button
          aria-pressed={selectionMode === "multiple"}
          onClick={() => {
            setSelectionMode("multiple")
          }}
          selected={selectionMode === "multiple"}
          size="sm"
          type="button"
          variant="outline"
        >
          {isChinese ? "多选" : "Multiple choices"}
        </Button>
      </fieldset>
      <Question
        description={
          isChinese
            ? "选择字段，也可以补充自定义导出要求。"
            : "Choose fields, add your own export instructions, or do both."
        }
        onSubmit={setResponse}
        options={options}
        selectionMode={selectionMode}
        prompt={
          isChinese
            ? "道路图层导出时需要哪些字段？"
            : "Which fields should the road layer export include?"
        }
        submitLabel={isChinese ? "提交回答" : "Submit answer"}
        pendingLabel={isChinese ? "正在提交回答…" : "Submitting answer…"}
        textInput={{
          label: isChinese ? "自定义导出要求" : "Custom export instructions",
          placeholder: isChinese ? "例如，仅导出主干道" : "For example, export only major roads",
        }}
      />
      <p className="wrap-break-word text-body-sm text-muted-foreground" role="status">
        {response && (isChinese ? `已提交：${summary}` : `Submitted: ${summary}`)}
      </p>
    </div>
  )
}
