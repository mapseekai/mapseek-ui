"use client"

import { IconCircle, IconCircleCheck, IconPaperclip } from "@tabler/icons-react"
import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  Collapsible,
  type CollapsibleContent,
  type CollapsibleTrigger,
} from "@/registry/ui/collapsible"
import { ScrollArea } from "@/registry/ui/scroll-area"
import {
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
export type QueueProps = ComponentProps<"div">

export function Queue({ className, ...props }: QueueProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-2 rounded-lg border border-border bg-card p-3 text-card-foreground",
        className,
      )}
      data-slot="queue"
      {...props}
    />
  )
}

export type QueueSectionProps = ComponentProps<typeof Collapsible>

export function QueueSection({ className, defaultOpen = true, ...props }: QueueSectionProps) {
  return (
    <Collapsible
      className={(state) =>
        cn(
          "flex w-full min-w-0 flex-col",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="queue-section"
      defaultOpen={defaultOpen}
      {...props}
    />
  )
}

export type QueueSectionTriggerProps = ComponentProps<typeof CollapsibleTrigger>

export function QueueSectionTrigger({ className, children, ...props }: QueueSectionTriggerProps) {
  return (
    <TraceCollapsibleTrigger
      className={(state) =>
        cn(
          "group/queue-section-trigger",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="queue-section-trigger"
      {...props}
    >
      {children}
    </TraceCollapsibleTrigger>
  )
}

export type QueueSectionLabelProps = ComponentProps<"span"> & {
  label: string
  count?: number
  icon?: ReactNode
}

export function QueueSectionLabel({
  className,
  children,
  label,
  count,
  icon,
  ...props
}: QueueSectionLabelProps) {
  const labelContent = typeof children === "boolean" ? undefined : children

  return (
    <TraceLine
      className={cn("whitespace-normal", className)}
      data-slot="queue-section-label"
      {...props}
    >
      {labelContent ?? (
        <>
          {icon && <TraceIcon>{icon}</TraceIcon>}
          <TraceTitle>{label}</TraceTitle>
          {count !== undefined && <TraceDescription>{count}</TraceDescription>}
        </>
      )}
    </TraceLine>
  )
}

export type QueueSectionContentProps = ComponentProps<typeof CollapsibleContent>

export function QueueSectionContent({ className, ...props }: QueueSectionContentProps) {
  return (
    <TraceCollapsibleContent
      className={typeof className === "string" ? className : undefined}
      data-slot="queue-section-content"
      {...props}
    />
  )
}

export type QueueListProps = ComponentProps<typeof ScrollArea>

export function QueueList({
  "aria-label": label,
  "aria-labelledby": labelledBy,
  className,
  children,
  ...props
}: QueueListProps) {
  return (
    <ScrollArea
      className={(state) =>
        cn(
          "flex max-h-40 min-w-0 flex-col",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="queue-list"
      {...props}
    >
      {/* biome-ignore lint/a11y/noRedundantRoles: Safari needs the list role when Tailwind resets list markers. */}
      <ul aria-label={label} aria-labelledby={labelledBy} className="min-w-0 pe-2" role="list">
        {children}
      </ul>
    </ScrollArea>
  )
}

export type QueueItemProps = ComponentProps<"li"> & {
  completed?: boolean
  statusLabel?: string
}

export function QueueItem({
  className,
  children,
  completed = false,
  statusLabel,
  ...props
}: QueueItemProps) {
  return (
    <li
      className={cn(
        "group/queue-item flex min-w-0 flex-col gap-1 rounded-sm px-2 py-1 text-body-md text-foreground hover:bg-accent/50 focus-within:bg-accent/50",
        className,
      )}
      data-completed={completed || undefined}
      data-slot="queue-item"
      {...props}
    >
      <span className="sr-only">{statusLabel ?? (completed ? "Completed" : "Pending")}</span>
      {children}
    </li>
  )
}

export type QueueItemIndicatorProps = ComponentProps<"span">

export function QueueItemIndicator({ className, children, ...props }: QueueItemIndicatorProps) {
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 text-muted-foreground", className)}
      data-slot="queue-item-indicator"
      {...props}
    >
      {children ?? (
        <>
          <IconCircle className="size-3.5 group-data-[completed]/queue-item:hidden" />
          <IconCircleCheck className="hidden size-3.5 text-primary group-data-[completed]/queue-item:block" />
        </>
      )}
    </span>
  )
}

export type QueueItemContentProps = ComponentProps<"span">

export function QueueItemContent({ className, ...props }: QueueItemContentProps) {
  return (
    <span
      className={cn(
        "min-w-0 flex-1 wrap-anywhere group-data-[completed]/queue-item:text-muted-foreground group-data-[completed]/queue-item:line-through",
        className,
      )}
      data-slot="queue-item-content"
      {...props}
    />
  )
}

export type QueueItemDescriptionProps = ComponentProps<"div">

export function QueueItemDescription({ className, ...props }: QueueItemDescriptionProps) {
  return (
    <div
      className={cn("min-w-0 wrap-anywhere text-body-sm text-muted-foreground", className)}
      data-slot="queue-item-description"
      {...props}
    />
  )
}

export type QueueItemActionsProps = ComponentProps<"div">

export function QueueItemActions({ className, ...props }: QueueItemActionsProps) {
  return (
    <div
      className={cn("flex shrink-0 items-center gap-1", className)}
      data-slot="queue-item-actions"
      {...props}
    />
  )
}

export type QueueItemActionProps = Omit<ComponentProps<typeof Button>, "size" | "variant">

export function QueueItemAction(props: QueueItemActionProps) {
  return (
    <Button
      data-slot="queue-item-action"
      motion="none"
      size="icon-xs"
      tone="muted"
      type="button"
      variant="ghost"
      {...props}
    />
  )
}

export type QueueItemAttachmentProps = ComponentProps<"div">

export function QueueItemAttachment({ className, ...props }: QueueItemAttachmentProps) {
  return (
    <div
      className={cn("flex min-w-0 flex-wrap items-center gap-1", className)}
      data-slot="queue-item-attachment"
      {...props}
    />
  )
}

export type QueueItemImageProps = ComponentProps<"img">

export function QueueItemImage({ className, alt = "", ...props }: QueueItemImageProps) {
  return (
    <img
      alt={alt}
      className={cn("size-8 rounded-sm border border-border object-cover", className)}
      data-slot="queue-item-image"
      height={32}
      loading="lazy"
      width={32}
      {...props}
    />
  )
}

export type QueueItemFileProps = ComponentProps<"span">

export function QueueItemFile({ className, children, ...props }: QueueItemFileProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-secondary px-1.5 py-0.5 text-body-sm text-secondary-foreground",
        className,
      )}
      data-slot="queue-item-file"
      {...props}
    >
      <IconPaperclip aria-hidden className="size-3 shrink-0" />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </span>
  )
}
