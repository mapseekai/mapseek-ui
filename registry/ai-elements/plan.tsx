"use client"

import { IconChevronDown, IconRoute } from "@tabler/icons-react"
import { type ComponentProps, createContext, useContext } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Collapsible, type CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"
import { TraceCollapsibleContent, TraceIcon } from "@/registry/ui/trace"

import { Shimmer } from "./shimmer"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
const PlanStreamingContext = createContext(false)

export type PlanProps = ComponentProps<typeof Collapsible> & {
  isStreaming?: boolean
}

export function Plan({ className, isStreaming = false, ...props }: PlanProps) {
  return (
    <PlanStreamingContext.Provider value={isStreaming}>
      <Collapsible
        aria-busy={isStreaming || undefined}
        className={(state) =>
          cn(
            "flex w-full flex-col gap-2 min-w-0",
            typeof className === "function" ? className(state) : className,
          )
        }
        data-slot="plan"
        {...props}
      />
    </PlanStreamingContext.Provider>
  )
}

export type PlanHeaderProps = ComponentProps<"div">

export function PlanHeader({ className, ...props }: PlanHeaderProps) {
  return (
    <div
      className={cn(
        "grid min-w-0 items-start gap-1 has-data-[slot=plan-action]:grid-cols-[minmax(0,1fr)_auto]",
        className,
      )}
      data-slot="plan-header"
      {...props}
    />
  )
}

export type PlanTitleProps = ComponentProps<"div">

export function PlanTitle({ className, children, ...props }: PlanTitleProps) {
  const isStreaming = useContext(PlanStreamingContext)

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-2 text-body-md-medium text-foreground wrap-anywhere",
        className,
      )}
      data-slot="plan-title"
      {...props}
    >
      <TraceIcon>
        <IconRoute className="text-muted-foreground" />
      </TraceIcon>
      <span className="min-w-0 truncate">
        {isStreaming && typeof children === "string" ? <Shimmer>{children}</Shimmer> : children}
      </span>
    </div>
  )
}

export type PlanDescriptionProps = ComponentProps<"div">

export function PlanDescription({ className, children, ...props }: PlanDescriptionProps) {
  const isStreaming = useContext(PlanStreamingContext)

  return (
    <div
      className={cn("ms-6 min-w-0 text-body-sm text-muted-foreground wrap-anywhere", className)}
      data-slot="plan-description"
      {...props}
    >
      {isStreaming && typeof children === "string" ? <Shimmer>{children}</Shimmer> : children}
    </div>
  )
}

export type PlanActionProps = ComponentProps<"div">

export function PlanAction({ className, ...props }: PlanActionProps) {
  return (
    <div
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      data-slot="plan-action"
      {...props}
    />
  )
}

export type PlanTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  label?: string
}

export function PlanTrigger({
  className,
  children,
  label = "Toggle plan",
  render,
  ...props
}: PlanTriggerProps) {
  if (render) {
    return (
      <CollapsibleTrigger
        className={(state) =>
          cn("group/plan-trigger", typeof className === "function" ? className(state) : className)
        }
        data-slot="plan-trigger"
        render={render}
        {...props}
      />
    )
  }

  const hasChildren = children !== null && children !== undefined && typeof children !== "boolean"

  return (
    <CollapsibleTrigger
      className={(state) =>
        cn("group/plan-trigger", typeof className === "function" ? className(state) : className)
      }
      data-slot="plan-trigger"
      render={<Button size={hasChildren ? "sm" : "icon-sm"} variant="ghost" />}
      {...props}
    >
      {hasChildren ? (
        children
      ) : (
        <>
          <IconChevronDown
            aria-hidden
            className="transition-transform motion-reduce:transition-none group-data-[panel-open]/plan-trigger:rotate-180"
          />
          <span className="sr-only">{label}</span>
        </>
      )}
    </CollapsibleTrigger>
  )
}

export type PlanContentProps = ComponentProps<typeof CollapsibleContent>

export function PlanContent({ className, ...props }: PlanContentProps) {
  return (
    <TraceCollapsibleContent
      className={typeof className === "string" ? className : undefined}
      data-slot="plan-content"
      {...props}
    />
  )
}

export type PlanFooterProps = ComponentProps<"div">

export function PlanFooter({ className, ...props }: PlanFooterProps) {
  return (
    <div
      className={cn("ms-6 flex flex-wrap items-center gap-2 pt-1", className)}
      data-slot="plan-footer"
      {...props}
    />
  )
}
