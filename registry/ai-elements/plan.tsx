"use client"

import { IconChevronDown } from "@tabler/icons-react"
import { type ComponentProps, createContext, useContext } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

import { Shimmer } from "./shimmer"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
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
            "min-w-0 has-data-[slot=plan-footer]:pb-0",
            typeof className === "function" ? className(state) : className,
          )
        }
        data-slot="plan"
        render={<Card />}
        {...props}
      />
    </PlanStreamingContext.Provider>
  )
}

export type PlanHeaderProps = ComponentProps<typeof CardHeader>

export function PlanHeader({ className, ...props }: PlanHeaderProps) {
  return (
    <CardHeader
      className={cn(
        "min-w-0 has-data-[slot=plan-action]:grid-cols-[minmax(0,1fr)_auto]",
        className,
      )}
      data-slot="plan-header"
      {...props}
    />
  )
}

export type PlanTitleProps = ComponentProps<typeof CardTitle>

export function PlanTitle({ className, children, ...props }: PlanTitleProps) {
  const isStreaming = useContext(PlanStreamingContext)

  return (
    <CardTitle className={cn("min-w-0 wrap-anywhere", className)} data-slot="plan-title" {...props}>
      {isStreaming && typeof children === "string" ? <Shimmer>{children}</Shimmer> : children}
    </CardTitle>
  )
}

export type PlanDescriptionProps = ComponentProps<typeof CardDescription>

export function PlanDescription({ className, children, ...props }: PlanDescriptionProps) {
  const isStreaming = useContext(PlanStreamingContext)

  return (
    <CardDescription
      className={cn("min-w-0 wrap-anywhere", className)}
      data-slot="plan-description"
      {...props}
    >
      {isStreaming && typeof children === "string" ? <Shimmer>{children}</Shimmer> : children}
    </CardDescription>
  )
}

export type PlanActionProps = ComponentProps<typeof CardAction>

export function PlanAction(props: PlanActionProps) {
  return <CardAction data-slot="plan-action" {...props} />
}

export type PlanTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  label?: string
}

export function PlanTrigger({
  className,
  children,
  label = "Toggle plan",
  ...props
}: PlanTriggerProps) {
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
            className="motion-safe:transition-transform group-data-[panel-open]/plan-trigger:rotate-180"
          />
          <span className="sr-only">{label}</span>
        </>
      )}
    </CollapsibleTrigger>
  )
}

export type PlanContentProps = ComponentProps<typeof CollapsibleContent>

export function PlanContent(props: PlanContentProps) {
  return <CollapsibleContent data-slot="plan-content" render={<CardContent />} {...props} />
}

export type PlanFooterProps = ComponentProps<typeof CardFooter>

export function PlanFooter(props: PlanFooterProps) {
  return <CardFooter data-slot="plan-footer" {...props} />
}
