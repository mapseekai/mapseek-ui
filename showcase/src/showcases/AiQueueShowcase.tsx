import { IconArrowBackUp, IconArrowBarToUp, IconCheck } from "@tabler/icons-react"
import { useRef, useState } from "react"
import {
  Queue,
  QueueItem,
  QueueItemAction,
  QueueItemActions,
  QueueItemAttachment,
  QueueItemContent,
  QueueItemFile,
  QueueItemIndicator,
  QueueList,
  QueueSection,
  QueueSectionContent,
  QueueSectionLabel,
  QueueSectionTrigger,
} from "@/registry/ai-elements/queue"
import type { LocalizedDemoProps } from "./types"

const initialJobs = [
  { id: "attributes", en: "Extract road attributes", "zh-CN": "提取道路属性", completed: false },
  { id: "coverage", en: "Measure survey coverage", "zh-CN": "统计普查覆盖范围", completed: false },
  { id: "preview", en: "Render the inspection map", "zh-CN": "渲染核查地图", completed: false },
  { id: "topology", en: "Verify road connectivity", "zh-CN": "检查道路连通性", completed: false },
  { id: "publish", en: "Export the publication layers", "zh-CN": "导出发布图层", completed: false },
  { id: "report", en: "Create the survey report", "zh-CN": "生成道路普查报告", completed: false },
  { id: "import", en: "Import survey data", "zh-CN": "导入普查数据", completed: true },
]

export function AiQueueOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [jobs, setJobs] = useState(initialJobs)
  const pendingTriggerRef = useRef<HTMLButtonElement>(null)
  const completedTriggerRef = useRef<HTMLButtonElement>(null)
  const copy =
    locale === "zh-CN"
      ? {
          queue: "道路普查任务队列",
          pending: "待处理",
          completed: "已完成",
          emptyPending: "没有待处理任务。",
          emptyCompleted: "没有已完成任务。",
          move: "移至队首",
          complete: "完成任务",
          restore: "移回待处理队列",
        }
      : {
          queue: "Road survey job queue",
          pending: "Pending",
          completed: "Completed",
          emptyPending: "No pending jobs.",
          emptyCompleted: "No completed jobs.",
          move: "Move to front",
          complete: "Complete job",
          restore: "Return to queue",
        }
  const sections = [
    {
      completed: false,
      label: copy.pending,
      empty: copy.emptyPending,
      triggerRef: pendingTriggerRef,
    },
    {
      completed: true,
      label: copy.completed,
      empty: copy.emptyCompleted,
      triggerRef: completedTriggerRef,
    },
  ]

  const moveToFront = (id: string) => {
    pendingTriggerRef.current?.focus()
    setJobs((current) => {
      const job = current.find((entry) => entry.id === id)
      return job ? [job, ...current.filter((entry) => entry.id !== id)] : current
    })
  }

  const toggleCompleted = (id: string, completed: boolean) => {
    const trigger = completed ? completedTriggerRef : pendingTriggerRef
    trigger.current?.focus()
    setJobs((current) =>
      current.map((job) => (job.id === id ? { ...job, completed: !completed } : job)),
    )
  }

  return (
    <Queue aria-label={copy.queue} className="mx-auto w-full max-w-md" role="region">
      {sections.map((section) => {
        const sectionJobs = jobs.filter((job) => job.completed === section.completed)

        return (
          <QueueSection key={String(section.completed)}>
            <QueueSectionTrigger ref={section.triggerRef}>
              <QueueSectionLabel count={sectionJobs.length} label={section.label} />
            </QueueSectionTrigger>
            <QueueSectionContent>
              {sectionJobs.length === 0 ? (
                <p className="px-2.5 py-2 text-body-sm text-muted-foreground">{section.empty}</p>
              ) : (
                <QueueList aria-label={section.label}>
                  {sectionJobs.map((job, index) => {
                    const title = job[locale]
                    const toggleLabel = [job.completed ? copy.restore : copy.complete, title].join(
                      " · ",
                    )
                    const moveLabel = [copy.move, title].join(" · ")

                    return (
                      <QueueItem completed={job.completed} key={job.id} statusLabel={section.label}>
                        <div className="flex min-w-0 items-center gap-2">
                          <QueueItemIndicator />
                          <QueueItemContent>{title}</QueueItemContent>
                          <QueueItemActions>
                            {!job.completed && (
                              <QueueItemAction
                                aria-label={moveLabel}
                                disabled={index === 0}
                                onClick={() => moveToFront(job.id)}
                                title={moveLabel}
                              >
                                <IconArrowBarToUp aria-hidden />
                              </QueueItemAction>
                            )}
                            <QueueItemAction
                              aria-label={toggleLabel}
                              onClick={() => toggleCompleted(job.id, job.completed)}
                              title={toggleLabel}
                            >
                              {job.completed ? (
                                <IconArrowBackUp aria-hidden />
                              ) : (
                                <IconCheck aria-hidden />
                              )}
                            </QueueItemAction>
                          </QueueItemActions>
                        </div>
                        {job.id === "import" && (
                          <QueueItemAttachment className="ps-5">
                            <QueueItemFile>survey-roads.gpkg</QueueItemFile>
                          </QueueItemAttachment>
                        )}
                      </QueueItem>
                    )
                  })}
                </QueueList>
              )}
            </QueueSectionContent>
          </QueueSection>
        )
      })}
    </Queue>
  )
}
