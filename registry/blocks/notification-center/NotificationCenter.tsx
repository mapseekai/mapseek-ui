"use client"

import {
  IconAlertTriangle,
  IconBell,
  IconCheck,
  IconDatabase,
  IconLoader2,
  IconMap2,
  IconRefresh,
  IconX,
} from "@tabler/icons-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { IconButton } from "@/components/ui/icon-button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"

import type {
  NotificationCenterItem,
  NotificationCenterProps,
  NotificationCenterStatusTone,
} from "./types"

type NotificationFilter = "all" | "processing" | "success" | "failed"

const TONE_STYLE: Record<NotificationCenterStatusTone, { icon: string; badge: string }> = {
  processing: {
    icon: "text-warning",
    badge: "bg-warning/10 text-warning",
  },
  success: {
    icon: "text-primary",
    badge: "bg-primary/10 text-primary",
  },
  failed: {
    icon: "text-destructive",
    badge: "bg-destructive/10 text-destructive",
  },
  idle: {
    icon: "text-muted-foreground",
    badge: "bg-muted text-muted-foreground",
  },
}

export function NotificationCenter({
  items,
  labels,
  isLoading,
  isError,
  streamActive,
  onRetry,
  onClearAll,
  onClearItem,
}: NotificationCenterProps) {
  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("all")
  const total = items.length
  const counts = getCounts(items)
  const newestItems = [...items].reverse()
  const filteredItems =
    activeFilter === "all"
      ? newestItems
      : newestItems.filter((item) => item.statusTone === activeFilter)
  const stateText = isLoading
    ? labels.loadingTitle
    : isError
      ? labels.errorTitle
      : `${labels.total}: ${total}`
  const showSummary = total > 0 && !isLoading && !isError
  const badgeTone =
    counts.failed > 0
      ? "bg-destructive text-destructive-foreground"
      : "bg-primary text-primary-foreground"

  const filterTabs: {
    key: NotificationFilter
    label: string
    count: number
    dotClass?: string
    countClass?: string
  }[] = [
    { key: "all", label: labels.all ?? labels.total, count: total },
    {
      key: "processing",
      label: labels.processing,
      count: counts.processing,
      dotClass: counts.processing > 0 ? "bg-warning" : undefined,
    },
    { key: "success", label: labels.completed, count: counts.success },
    {
      key: "failed",
      label: labels.failed,
      count: counts.failed,
      dotClass: counts.failed > 0 ? "bg-destructive" : undefined,
      countClass: counts.failed > 0 ? "text-destructive" : undefined,
    },
  ]

  return (
    <Popover>
      <PopoverTrigger
        render={<IconButton className="relative" label={`${labels.trigger}, ${stateText}`} />}
      >
        <IconBell aria-hidden="true" stroke={1.75} />
        {showSummary ? (
          <span
            aria-hidden="true"
            className={cn(
              "mono tnum pointer-events-none absolute top-0 inset-e-0 inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-1 text-[9px] font-semibold leading-none ring-1 ring-background",
              badgeTone,
            )}
          >
            {total > 9 ? "9+" : total}
          </span>
        ) : null}
      </PopoverTrigger>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {stateText}
      </span>
      <PopoverContent
        variant="flush"
        align="end"
        className="max-h-(--available-height) w-[388px] max-w-[calc(100vw-2rem)] overflow-x-hidden overflow-y-auto overscroll-contain"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <PopoverTitle truncate={true} title={labels.title}>
              {labels.title}
            </PopoverTitle>
            <span
              role="status"
              aria-live="polite"
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-label-md font-medium leading-none",
                streamActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full",
                  streamActive ? "bg-primary" : "bg-muted-foreground/50",
                )}
              />
              {streamActive ? labels.streamActive : labels.streamIdle}
            </span>
          </div>
          <PopoverDescription className="sr-only">{stateText}</PopoverDescription>
          {showSummary && onClearAll ? (
            <Button variant="ghost" size="xs" tone="muted" onClick={onClearAll}>
              {labels.clearAll}
            </Button>
          ) : null}
        </div>

        {showSummary ? (
          <div className="border-b border-border bg-muted/30 px-2.5 py-1.5">
            <Tabs
              variant="flush"
              value={activeFilter}
              onValueChange={(value) => setActiveFilter(value as NotificationFilter)}
            >
              <TabsList aria-label={labels.title} className="w-full">
                {filterTabs.map((tab) => (
                  <TabsTrigger key={tab.key} value={tab.key}>
                    {tab.dotClass ? (
                      <span
                        aria-hidden="true"
                        className={cn("size-1.5 shrink-0 rounded-full", tab.dotClass)}
                      />
                    ) : null}
                    <span className="truncate">{tab.label}</span>
                    <span className={cn("mono tnum text-label-md", tab.countClass)}>
                      {tab.count}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        ) : null}

        {isLoading ? (
          <LoadingState label={labels.loadingTitle} />
        ) : isError ? (
          <ErrorState labels={labels} onRetry={onRetry} />
        ) : total === 0 ? (
          <EmptyState labels={labels} />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            labels={{
              emptyTitle: labels.filterEmptyTitle ?? labels.emptyTitle,
              emptyDescription: labels.filterEmptyDescription ?? labels.emptyDescription,
            }}
          />
        ) : (
          <ul className="min-h-16 max-h-[420px] divide-y divide-border/50 overflow-y-auto overscroll-contain">
            {filteredItems.map((item) => (
              <NotificationRow
                key={item.key}
                item={item}
                labels={labels}
                onClearItem={onClearItem}
              />
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  )
}

function LoadingState({ label }: { label: string }) {
  return (
    <div className="divide-y divide-border/50" role="status" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-start gap-2.5 px-3.5 py-2.5">
          <Skeleton className="mt-0.5 size-7 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-3.5 w-3/5" />
              <Skeleton className="h-4 w-12 shrink-0" />
            </div>
            <Skeleton className="h-3 w-4/5" />
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <Skeleton className="h-3.5 w-2/5" />
              <Skeleton className="h-3 w-10 shrink-0" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState({
  labels,
}: {
  labels: Pick<NotificationCenterProps["labels"], "emptyTitle" | "emptyDescription">
}) {
  return (
    <Empty size="sm" role="status">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconBell aria-hidden="true" size={14} stroke={1.75} />
        </EmptyMedia>
        <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
        <EmptyDescription>{labels.emptyDescription}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

function ErrorState({ labels, onRetry }: Pick<NotificationCenterProps, "labels" | "onRetry">) {
  return (
    <Empty size="sm" role="alert">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconAlertTriangle aria-hidden="true" size={14} stroke={1.75} />
        </EmptyMedia>
        <EmptyTitle>{labels.errorTitle}</EmptyTitle>
        <EmptyDescription>{labels.errorDescription}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm" onClick={onRetry} disabled={!onRetry}>
          <IconRefresh aria-hidden="true" data-icon="inline-start" stroke={1.75} />
          {labels.retry}
        </Button>
      </EmptyContent>
    </Empty>
  )
}

function NotificationRow({
  item,
  labels,
  onClearItem,
}: {
  item: NotificationCenterItem
  labels: NotificationCenterProps["labels"]
  onClearItem?: NotificationCenterProps["onClearItem"]
}) {
  return (
    <li className="group flex items-start gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-accent/50">
      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-border/70 bg-muted/40 text-muted-foreground">
        {item.sourceType === "TILESET" ? (
          <IconMap2 aria-hidden="true" size={15} stroke={1.75} />
        ) : (
          <IconDatabase aria-hidden="true" size={15} stroke={1.75} />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-body-md-medium text-foreground" title={item.title}>
            {item.title}
          </span>
          <div className="relative flex shrink-0 items-center justify-end gap-1">
            <StatusBadge item={item} hideOnHover={Boolean(onClearItem)} />
            {onClearItem ? (
              <Button
                reveal={true}
                variant="ghost"
                size="icon-xs"
                tone="muted"
                aria-label={labels.clearOne}
                title={labels.clearOne}
                className="pointer-events-none absolute inset-e-0 group-hover:pointer-events-auto group-focus-within:pointer-events-auto [@media(hover:none)]:static [@media(hover:none)]:pointer-events-auto"
                onClick={() => onClearItem(item)}
              >
                <IconX aria-hidden="true" stroke={1.75} />
              </Button>
            ) : null}
          </div>
        </div>
        <div
          className="mt-0.5 truncate text-body-sm text-muted-foreground"
          title={item.description}
        >
          {item.description}
        </div>
        <div className="mt-1.5 flex min-w-0 items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <Tag color="gray" size="sm" className="shrink-0">
              {item.sourceLabel}
            </Tag>
            <span
              className="mono min-w-0 truncate text-label-md text-muted-foreground/80"
              title={item.sourceUid}
              translate="no"
            >
              {item.sourceUid}
            </span>
          </div>
          {item.timestamp ? (
            <span className="shrink-0 text-label-md text-muted-foreground/75 tabular-nums">
              {item.timestamp}
            </span>
          ) : null}
        </div>
      </div>
    </li>
  )
}

function StatusBadge({
  item,
  hideOnHover,
}: {
  item: NotificationCenterItem
  hideOnHover: boolean
}) {
  const tone = TONE_STYLE[item.statusTone]
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-sm px-1.5 py-0.5 text-label-md font-medium leading-none",
        tone.badge,
        hideOnHover &&
          "transition-opacity group-hover:opacity-0 group-focus-within:opacity-0 motion-reduce:transition-none [@media(hover:none)]:opacity-100",
      )}
    >
      <StatusIcon tone={item.statusTone} className={tone.icon} />
      {item.statusLabel}
    </span>
  )
}

function StatusIcon({
  tone,
  className,
}: {
  tone: NotificationCenterStatusTone
  className: string
}) {
  if (tone === "failed") {
    return <IconX aria-hidden="true" size={11} stroke={1.75} className={className} />
  }
  if (tone === "success") {
    return <IconCheck aria-hidden="true" size={11} stroke={1.75} className={className} />
  }
  if (tone === "processing") {
    return (
      <IconLoader2
        aria-hidden="true"
        size={11}
        stroke={1.75}
        className={cn("animate-spin motion-reduce:animate-none", className)}
      />
    )
  }
  return <IconBell aria-hidden="true" size={11} stroke={1.75} className={className} />
}

function getCounts(items: NotificationCenterItem[]) {
  return items.reduce(
    (acc, item) => {
      if (item.statusTone === "processing") acc.processing += 1
      if (item.statusTone === "success") acc.success += 1
      if (item.statusTone === "failed") acc.failed += 1
      return acc
    },
    { processing: 0, success: 0, failed: 0 },
  )
}
