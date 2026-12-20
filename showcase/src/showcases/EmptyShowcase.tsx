import { Button } from "@registry/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@registry/ui/empty"
import { Separator } from "@registry/ui/separator"
import { IconBox, IconMap2, IconSearch } from "@tabler/icons-react"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const PROJECT_LABELS = {
  "zh-CN": { title: "未命名项目", description: "已创建示例项目。", reset: "重置" },
  en: { title: "Untitled project", description: "Demo project created.", reset: "Reset" },
}

export function EmptyOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [hasProject, setHasProject] = useState(false)
  const projectLabels = PROJECT_LABELS[locale]

  return (
    <div className="grid w-full max-w-xl">
      <Empty data-demo="empty-default">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconBox size={16} stroke={1.5} />
          </EmptyMedia>
          <EmptyTitle>No datasets</EmptyTitle>
          <EmptyDescription>Upload your first dataset to get started.</EmptyDescription>
        </EmptyHeader>
      </Empty>

      <Separator />

      <Empty data-demo="empty-action">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconMap2 size={16} stroke={1.5} />
          </EmptyMedia>
          <EmptyTitle>{hasProject ? projectLabels.title : "No projects yet"}</EmptyTitle>
          <EmptyDescription>
            <output>
              {hasProject
                ? projectLabels.description
                : "Create a new project or open an existing one."}
            </output>
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            size="sm"
            onClick={() => {
              setHasProject((value) => !value)
            }}
          >
            {hasProject ? projectLabels.reset : "New project"}
          </Button>
        </EmptyContent>
      </Empty>

      <Separator />

      <Empty data-demo="empty-no-action">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconSearch size={16} stroke={1.5} />
          </EmptyMedia>
          <EmptyTitle>No layers found</EmptyTitle>
          <EmptyDescription>Try a different search term or filter.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}
