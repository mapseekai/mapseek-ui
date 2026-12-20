"use client"

import {
  IconChevronDown,
  IconCircle,
  IconCircleCheck,
  IconCircleX,
  IconLoader2,
  IconSearch,
} from "@tabler/icons-react"
import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
const taskStatusDetails = {
  pending: { icon: IconCircle, label: "Pending", className: "text-muted-foreground" },
  running: {
    icon: IconLoader2,
    label: "Running",
    className: "text-info motion-safe:animate-spin",
  },
  completed: { icon: IconCircleCheck, label: "Completed", className: "text-primary" },
  failed: { icon: IconCircleX, label: "Failed", className: "text-destructive" },
}

export type TaskStatus = keyof typeof taskStatusDetails

export type TaskProps = ComponentProps<typeof Collapsible>

export function Task({ className, defaultOpen = true, ...props }: TaskProps) {
  return (
    <Collapsible
      className={(state) =>
        cn("min-w-0", typeof className === "function" ? className(state) : className)
      }
      data-slot="task"
      defaultOpen={defaultOpen}
      {...props}
    />
  )
}

export type TaskTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  title: string
  status?: TaskStatus
  statusLabel?: string
}

export function TaskTrigger({
  className,
  children,
  title,
  status,
  statusLabel,
  ...props
}: TaskTriggerProps) {
  const statusDetails = status ? taskStatusDetails[status] : undefined
  const StatusIcon = statusDetails?.icon ?? IconSearch
  const label = statusLabel ?? statusDetails?.label
  const triggerTitle = typeof children === "boolean" ? title : (children ?? title)

  return (
    <CollapsibleTrigger
      className={(state) =>
        cn(
          "group/task-trigger w-full justify-start",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="task-trigger"
      data-status={status}
      render={<Button size="menu" variant="ghost" />}
      {...props}
    >
      <StatusIcon
        aria-hidden
        className={cn("size-4", statusDetails?.className ?? "text-muted-foreground")}
      />
      <span className="min-w-0 flex-1 text-start wrap-anywhere whitespace-normal">
        {triggerTitle}
      </span>
      {label && (
        <span className="max-w-[40%] shrink-0 text-end wrap-anywhere text-body-sm whitespace-normal text-muted-foreground">
          {label}
        </span>
      )}
      <IconChevronDown
        aria-hidden
        className="size-4 text-muted-foreground motion-safe:transition-transform group-data-[panel-open]/task-trigger:rotate-180"
      />
    </CollapsibleTrigger>
  )
}

export type TaskContentProps = ComponentProps<typeof CollapsibleContent>

export function TaskContent({ children, ...props }: TaskContentProps) {
  return (
    <CollapsibleContent data-slot="task-content" {...props}>
      <div className="ms-5 mb-3 flex min-w-0 flex-col gap-2 border-s border-border ps-3 pe-3">
        {children}
      </div>
    </CollapsibleContent>
  )
}

export type TaskItemProps = ComponentProps<"div">

export function TaskItem({ className, ...props }: TaskItemProps) {
  return (
    <div
      className={cn("min-w-0 wrap-anywhere text-body-md text-muted-foreground", className)}
      data-slot="task-item"
      {...props}
    />
  )
}

export type TaskItemFileProps = ComponentProps<"span">

export function TaskItemFile({ className, ...props }: TaskItemFileProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-secondary px-1.5 py-0.5 wrap-anywhere text-body-sm text-secondary-foreground",
        className,
      )}
      data-slot="task-item-file"
      {...props}
    />
  )
}
