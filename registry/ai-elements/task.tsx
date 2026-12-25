"use client"

import {
  IconCircle,
  IconCircleCheck,
  IconCircleX,
  IconLoader2,
  IconSearch,
} from "@tabler/icons-react"
import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import { Collapsible, type CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"
import {
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
const taskStatusDetails = {
  pending: {
    icon: IconCircle,
    label: "Pending",
    className: "text-muted-foreground",
    traceStatus: "pending" as const,
  },
  running: {
    icon: IconLoader2,
    label: "Running",
    className: "text-info motion-safe:animate-spin",
    traceStatus: "running" as const,
  },
  completed: {
    icon: IconCircleCheck,
    label: "Completed",
    className: "text-primary",
    traceStatus: undefined,
  },
  failed: {
    icon: IconCircleX,
    label: "Failed",
    className: "text-destructive",
    traceStatus: "error" as const,
  },
}

export type TaskStatus = keyof typeof taskStatusDetails

export type TaskProps = ComponentProps<typeof Collapsible>

export function Task({ className, defaultOpen = true, ...props }: TaskProps) {
  return (
    <Collapsible
      className={(state) =>
        cn(
          "flex w-full min-w-0 flex-col",
          typeof className === "function" ? className(state) : className,
        )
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
  render,
  ...props
}: TaskTriggerProps) {
  if (render) {
    return (
      <CollapsibleTrigger
        className={(state) =>
          cn("group/task-trigger", typeof className === "function" ? className(state) : className)
        }
        data-slot="task-trigger"
        data-status={status}
        render={render}
        {...props}
      />
    )
  }

  const statusDetails = status ? taskStatusDetails[status] : undefined
  const StatusIcon = statusDetails?.icon ?? IconSearch
  const label = statusLabel ?? statusDetails?.label
  const triggerTitle = typeof children === "boolean" ? title : (children ?? title)

  return (
    <TraceCollapsibleTrigger
      className={(state) =>
        cn("group/task-trigger", typeof className === "function" ? className(state) : className)
      }
      data-slot="task-trigger"
      data-status={status}
      {...props}
    >
      <TraceLine status={statusDetails?.traceStatus}>
        <TraceIcon>
          <StatusIcon className={statusDetails?.className} />
        </TraceIcon>
        <TraceTitle>{triggerTitle}</TraceTitle>
        {label && <TraceDescription>{label}</TraceDescription>}
      </TraceLine>
    </TraceCollapsibleTrigger>
  )
}

export type TaskContentProps = ComponentProps<typeof CollapsibleContent>

export function TaskContent({ children, ...props }: TaskContentProps) {
  return (
    <TraceCollapsibleContent data-slot="task-content" {...props}>
      <div className="flex min-w-0 flex-col gap-2">{children}</div>
    </TraceCollapsibleContent>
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
