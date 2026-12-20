import { IconFileTypePdf, IconMap } from "@tabler/icons-react"
import { useState } from "react"
import { Task, TaskContent, TaskItem, TaskItemFile, TaskTrigger } from "@/registry/ai-elements/task"
import { Button } from "@/registry/ui/button"
import type { LocalizedDemoProps } from "./types"

export function AiTaskOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [isComplete, setIsComplete] = useState(false)
  const copy =
    locale === "zh-CN"
      ? {
          source: "读取道路图层",
          sourceDetail: "已从测量数据中提取道路和对应的编号。",
          check: "校验道路几何",
          checkDetail: "正在检查空几何和重复的道路编号。",
          result: "几何和编号均通过校验，校验报告已生成。",
          completed: "已完成",
          running: "进行中",
          finish: "完成校验",
          rerun: "重新校验",
        }
      : {
          source: "Read the road layer",
          sourceDetail: "Extracted the roads and their IDs from the survey data.",
          check: "Validate road geometry",
          checkDetail: "Checking for empty geometries and duplicate road IDs.",
          result: "The geometries and IDs passed validation. The report is ready.",
          completed: "Completed",
          running: "Running",
          finish: "Complete validation",
          rerun: "Run validation again",
        }

  return (
    <div className="mx-auto w-full max-w-md divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
      <Task defaultOpen={false}>
        <TaskTrigger status="completed" statusLabel={copy.completed} title={copy.source} />
        <TaskContent>
          <TaskItem className="flex flex-col items-start gap-2">
            <span>{copy.sourceDetail}</span>
            <TaskItemFile>
              <IconMap aria-hidden className="size-3.5 shrink-0" />
              survey-roads.gpkg
            </TaskItemFile>
          </TaskItem>
        </TaskContent>
      </Task>

      <Task onOpenChange={setIsOpen} open={isOpen}>
        <TaskTrigger
          status={isComplete ? "completed" : "running"}
          statusLabel={isComplete ? copy.completed : copy.running}
          title={copy.check}
        />
        <TaskContent>
          <TaskItem className="flex flex-col items-start gap-2">
            <span>{isComplete ? copy.result : copy.checkDetail}</span>
            {isComplete && (
              <TaskItemFile>
                <IconFileTypePdf aria-hidden className="size-3.5 shrink-0" />
                geometry-report.pdf
              </TaskItemFile>
            )}
          </TaskItem>
          <Button
            className="self-start"
            onClick={() => setIsComplete((complete) => !complete)}
            size="sm"
            variant="outline"
          >
            {isComplete ? copy.rerun : copy.finish}
          </Button>
        </TaskContent>
      </Task>
    </div>
  )
}
