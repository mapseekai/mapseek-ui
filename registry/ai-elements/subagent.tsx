"use client"

import { IconAlertCircle, IconCircle, IconCircleCheck, IconLoader2 } from "@tabler/icons-react"
import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/registry/lib/utils"
import {
  Collapsible,
  type CollapsibleContent,
  type CollapsibleTrigger,
} from "@/registry/ui/collapsible"
import {
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

// Adapted by Mapseek from shadcn/ui AI Elements (MIT).

export type SubagentStatus = "running" | "completed" | "error" | "idle"

function toTraceStatus(status: SubagentStatus): "running" | "error" | "pending" | undefined {
  if (status === "running") return "running"
  if (status === "error") return "error"
  if (status === "idle") return "pending"
  return undefined
}

export type SubagentProps = ComponentProps<typeof Collapsible> & {
  status?: SubagentStatus
}

export function Subagent({
  className,
  status = "idle",
  defaultOpen = true,
  ...props
}: SubagentProps) {
  return (
    <Collapsible
      data-slot="subagent"
      data-status={status}
      defaultOpen={defaultOpen}
      className={(state) =>
        cn(
          "flex w-full flex-col min-w-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  )
}

function SubagentStatusIcon({ status }: { status: SubagentStatus }) {
  if (status === "running") {
    return (
      <IconLoader2 aria-hidden className="size-4 shrink-0 text-info motion-safe:animate-spin" />
    )
  }
  if (status === "completed") {
    return <IconCircleCheck aria-hidden className="size-4 shrink-0 text-primary" />
  }
  if (status === "error") {
    return <IconAlertCircle aria-hidden className="size-4 shrink-0 text-destructive" />
  }
  return <IconCircle aria-hidden className="size-4 shrink-0 text-muted-foreground" />
}

export type SubagentHeaderProps = ComponentProps<typeof CollapsibleTrigger> & {
  title: ReactNode
  status?: SubagentStatus
  statusLabel?: string
}

export function SubagentHeader({
  className,
  title,
  status = "completed",
  statusLabel,
  children,
  ...props
}: SubagentHeaderProps) {
  return (
    <TraceCollapsibleTrigger data-slot="subagent-header" className={className} {...props}>
      <TraceLine status={toTraceStatus(status)}>
        <TraceIcon>
          <SubagentStatusIcon status={status} />
        </TraceIcon>
        <TraceTitle>{title}</TraceTitle>
        {statusLabel && <TraceDescription>{statusLabel}</TraceDescription>}
        {children}
      </TraceLine>
    </TraceCollapsibleTrigger>
  )
}

export type SubagentDetailsProps = ComponentProps<typeof CollapsibleContent>

export function SubagentDetails({ className, children, ...props }: SubagentDetailsProps) {
  return (
    <TraceCollapsibleContent
      data-slot="subagent-details"
      className={typeof className === "string" ? className : undefined}
      {...props}
    >
      <div className="flex flex-col gap-2">{children}</div>
    </TraceCollapsibleContent>
  )
}

export type SubagentRowProps = ComponentProps<typeof Collapsible> & {
  title: ReactNode
  status?: SubagentStatus
}

export function SubagentRow({
  title,
  status = "completed",
  className,
  children,
  defaultOpen = false,
  ...props
}: SubagentRowProps) {
  if (!children) {
    return (
      <TraceLine
        data-slot="subagent-row"
        status={toTraceStatus(status)}
        className={typeof className === "string" ? className : undefined}
      >
        <TraceIcon>
          <SubagentStatusIcon status={status} />
        </TraceIcon>
        <TraceTitle>
          <span className="font-mono">{title}</span>
        </TraceTitle>
      </TraceLine>
    )
  }

  return (
    <Collapsible
      data-slot="subagent-row"
      data-status={status}
      defaultOpen={defaultOpen}
      className={(state) =>
        cn(
          "flex w-full flex-col min-w-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={toTraceStatus(status)}>
          <TraceIcon>
            <SubagentStatusIcon status={status} />
          </TraceIcon>
          <TraceTitle>
            <span className="font-mono">{title}</span>
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <div className="overflow-x-auto rounded-md border border-border bg-card p-2 font-mono text-body-sm text-foreground">
          {children}
        </div>
      </TraceCollapsibleContent>
    </Collapsible>
  )
}

export type SubagentResultProps = ComponentProps<"div">

export function SubagentResult({ className, children, ...props }: SubagentResultProps) {
  return (
    <div
      data-slot="subagent-result"
      className={cn(
        "rounded-md border border-border bg-card p-2.5 text-body-sm text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
