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
import { IconArrowUpRight, IconBell, IconCloud, IconFolderCode } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    noProjects: "暂无项目",
    noProjectsDesc: "你还没有创建任何项目，从创建第一个项目开始吧。",
    createProject: "创建项目",
    importProject: "导入项目",
    learnMore: "了解更多",
    noNotifications: "暂无通知",
    noNotificationsDesc: "所有消息已处理完成，有新通知时将在这里显示。",
    refresh: "刷新",
    cloudEmpty: "云端存储为空",
    cloudEmptyDesc: "上传文件到云端存储，随时随地访问你的数据。",
    uploadFiles: "上传文件",
  },
  en: {
    noProjects: "No Projects Yet",
    noProjectsDesc:
      "You haven't created any projects yet. Get started by creating your first project.",
    createProject: "Create Project",
    importProject: "Import Project",
    learnMore: "Learn More",
    noNotifications: "No Notifications",
    noNotificationsDesc: "You're all caught up. New notifications will appear here.",
    refresh: "Refresh",
    cloudEmpty: "Cloud Storage Empty",
    cloudEmptyDesc: "Upload files to your cloud storage to access them anywhere.",
    uploadFiles: "Upload Files",
  },
} as const

export function EmptyOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="grid w-full max-w-xl">
      <Empty data-demo="empty-default">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconFolderCode aria-hidden />
          </EmptyMedia>
          <EmptyTitle>{demoLabels.noProjects}</EmptyTitle>
          <EmptyDescription>{demoLabels.noProjectsDesc}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex flex-wrap justify-center gap-2">
            <Button>{demoLabels.createProject}</Button>
            <Button variant="outline">{demoLabels.importProject}</Button>
          </div>
        </EmptyContent>
        <Button
          variant="link"
          tone="muted"
          render={<a href="#learn-more" />}
          nativeButton={false}
          size="sm"
        >
          {demoLabels.learnMore}
          <IconArrowUpRight aria-hidden data-icon="inline-end" />
        </Button>
      </Empty>

      <Separator />

      <Empty data-demo="empty-action">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconCloud aria-hidden />
          </EmptyMedia>
          <EmptyTitle>{demoLabels.cloudEmpty}</EmptyTitle>
          <EmptyDescription>{demoLabels.cloudEmptyDesc}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm">
            {demoLabels.uploadFiles}
          </Button>
        </EmptyContent>
      </Empty>

      <Separator />

      <Empty data-demo="empty-no-action">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconBell aria-hidden />
          </EmptyMedia>
          <EmptyTitle>{demoLabels.noNotifications}</EmptyTitle>
          <EmptyDescription>{demoLabels.noNotificationsDesc}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm">
            {demoLabels.refresh}
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
