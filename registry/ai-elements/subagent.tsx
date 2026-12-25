"use client"

import {
  IconAlertCircle,
  IconChevronRight,
  IconCircle,
  IconCircleCheck,
  IconLoader2,
} from "@tabler/icons-react"
import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

// Adapted by Mapseek from shadcn/ui AI Elements (MIT).

export type SubagentStatus = "running" | "completed" | "error" | "idle"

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
          "overflow-hidden rounded-lg border border-border bg-card text-card-foreground",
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
    <CollapsibleTrigger
      data-slot="subagent-header"
      className={(state) =>
        cn(
          "group flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 text-start text-body-md-medium outline-none transition-colors hover:bg-accent/50 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <IconChevronRight
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform group-data-[panel-open]:rotate-90"
      />
      <SubagentStatusIcon status={status} />
      <span className="min-w-0 flex-1 truncate text-foreground">{title}</span>
      {statusLabel && (
        <Badge variant="secondary" className="shrink-0">
          {statusLabel}
        </Badge>
      )}
      {children}
    </CollapsibleTrigger>
  )
}

export type SubagentDetailsProps = ComponentProps<typeof CollapsibleContent>

export function SubagentDetails({ className, children, ...props }: SubagentDetailsProps) {
  return (
    <CollapsibleContent
      data-slot="subagent-details"
      className={(state) =>
        cn(
          "flex flex-col gap-2 border-t border-border bg-muted/20 p-3",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </CollapsibleContent>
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
      <div
        data-slot="subagent-row"
        data-status={status}
        className={cn(
          "flex items-center gap-2 px-2 py-1 text-body-sm text-muted-foreground",
          className,
        )}
      >
        <SubagentStatusIcon status={status} />
        <span className="min-w-0 truncate font-mono text-foreground">{title}</span>
      </div>
    )
  }

  return (
    <Collapsible
      data-slot="subagent-row"
      data-status={status}
      defaultOpen={defaultOpen}
      className={(state) =>
        cn("min-w-0", typeof className === "function" ? className(state) : className)
      }
      {...props}
    >
      <CollapsibleTrigger
        render={
          <button
            type="button"
            className="group flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1 text-start text-body-sm outline-none transition-colors hover:bg-accent/50 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20"
          />
        }
      >
        <SubagentStatusIcon status={status} />
        <span className="min-w-0 flex-1 truncate font-mono text-foreground">{title}</span>
        <IconChevronRight
          aria-hidden
          className="size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform group-data-[panel-open]:rotate-90"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-1 ms-6">
        <div className="overflow-x-auto rounded-md border border-border bg-card p-2 font-mono text-body-sm text-foreground">
          {children}
        </div>
      </CollapsibleContent>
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
