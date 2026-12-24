"use client"

import { type ComponentProps, createContext, useContext, useMemo } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/ui/hover-card"
import { Progress } from "@/registry/ui/progress"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

const PERCENT_MAX = 100
const ICON_RADIUS = 10
const ICON_VIEWBOX = 24
const ICON_CENTER = 12
const ICON_STROKE_WIDTH = 2

export interface ContextUsage {
  inputTokens?: number
  outputTokens?: number
  reasoningTokens?: number
  cachedInputTokens?: number
  totalTokens?: number
}

interface ContextSchema {
  usedTokens: number
  maxTokens: number
  usage?: ContextUsage
  modelId?: string
  costUsd?: number
  formatCost?: (cost: number) => string
}

const ContextContext = createContext<ContextSchema | null>(null)

const useContextValue = () => {
  const context = useContext(ContextContext)
  if (!context) {
    throw new Error("Context components must be used within Context")
  }
  return context
}

const compactNumber = (value: number) =>
  new Intl.NumberFormat("en-US", {
    notation: "compact",
  }).format(value)

const formatPercent = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value)

const defaultFormatCost = (cost: number) => {
  const isTiny = cost > 0 && cost < 0.01
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: isTiny ? 4 : 2,
    maximumFractionDigits: isTiny ? 4 : 2,
  }).format(cost)
}

export type ContextProps = ComponentProps<typeof HoverCard> & ContextSchema

export const Context = ({
  usedTokens,
  maxTokens,
  usage,
  modelId,
  costUsd,
  formatCost,
  ...props
}: ContextProps) => {
  const value = useMemo(
    () => ({ usedTokens, maxTokens, usage, modelId, costUsd, formatCost }),
    [usedTokens, maxTokens, usage, modelId, costUsd, formatCost],
  )

  return (
    <ContextContext.Provider value={value}>
      <HoverCard {...props} />
    </ContextContext.Provider>
  )
}

const ContextIcon = () => {
  const { usedTokens, maxTokens } = useContextValue()
  const circumference = 2 * Math.PI * ICON_RADIUS
  const ratio = maxTokens > 0 ? Math.min(1, Math.max(0, usedTokens / maxTokens)) : 0
  const dashOffset = circumference * (1 - ratio)

  return (
    <svg
      aria-label="Model context usage"
      height="20"
      role="img"
      viewBox={`0 0 ${ICON_VIEWBOX} ${ICON_VIEWBOX}`}
      width="20"
      className="shrink-0"
    >
      <circle
        cx={ICON_CENTER}
        cy={ICON_CENTER}
        fill="none"
        opacity="0.22"
        r={ICON_RADIUS}
        stroke="currentColor"
        strokeWidth={ICON_STROKE_WIDTH}
      />
      <circle
        cx={ICON_CENTER}
        cy={ICON_CENTER}
        fill="none"
        opacity="0.85"
        r={ICON_RADIUS}
        stroke="currentColor"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        strokeWidth={ICON_STROKE_WIDTH}
        transform={`rotate(-90 ${ICON_CENTER} ${ICON_CENTER})`}
      />
    </svg>
  )
}

export type ContextTriggerProps = ComponentProps<typeof Button>

export const ContextTrigger = ({ children, className, ...props }: ContextTriggerProps) => {
  const { usedTokens, maxTokens } = useContextValue()
  const ratio = maxTokens > 0 ? Math.min(1, Math.max(0, usedTokens / maxTokens)) : 0

  return (
    <HoverCardTrigger
      delay={0}
      closeDelay={100}
      render={
        <Button
          data-slot="context-trigger"
          className={className}
          type="button"
          variant="ghost"
          size="sm"
          {...props}
        >
          {children ?? (
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <span className="text-body-sm-medium text-muted-foreground">
                {formatPercent(ratio)}
              </span>
              <ContextIcon />
            </span>
          )}
        </Button>
      }
    />
  )
}

export type ContextContentProps = ComponentProps<typeof HoverCardContent>

export const ContextContent = ({ className, children, ...props }: ContextContentProps) => (
  <HoverCardContent
    data-slot="context-content"
    variant="flush"
    className={cn("w-64 min-w-60 overflow-hidden", className)}
    {...props}
  >
    <div className="divide-y divide-border">{children}</div>
  </HoverCardContent>
)

export type ContextContentHeaderProps = ComponentProps<"div">

export const ContextContentHeader = ({
  children,
  className,
  ...props
}: ContextContentHeaderProps) => {
  const { usedTokens, maxTokens } = useContextValue()
  const ratio = maxTokens > 0 ? Math.min(1, Math.max(0, usedTokens / maxTokens)) : 0
  const percent = formatPercent(ratio)
  const used = compactNumber(usedTokens)
  const total = compactNumber(maxTokens)

  return (
    <div
      data-slot="context-content-header"
      className={cn("flex w-full flex-col gap-2 p-3", className)}
      {...props}
    >
      {children ?? (
        <>
          <div className="flex items-center justify-between gap-3 text-body-sm">
            <p className="font-mono font-medium tabular-nums text-foreground">{percent}</p>
            <p className="font-mono tabular-nums text-muted-foreground">
              {used} / {total}
            </p>
          </div>
          <Progress className="w-full" value={ratio * PERCENT_MAX} />
        </>
      )}
    </div>
  )
}

export type ContextContentBodyProps = ComponentProps<"div">

export const ContextContentBody = ({ children, className, ...props }: ContextContentBodyProps) => (
  <div
    data-slot="context-content-body"
    className={cn("flex w-full flex-col gap-1.5 p-3", className)}
    {...props}
  >
    {children}
  </div>
)

const TokensWithCost = ({ tokens, costText }: { tokens?: number; costText?: string }) => (
  <span className="font-mono tabular-nums text-foreground">
    {tokens === undefined ? "—" : compactNumber(tokens)}
    {costText ? <span className="ms-2 text-muted-foreground">• {costText}</span> : null}
  </span>
)

export type ContextInputUsageProps = ComponentProps<"div"> & {
  label?: string
  costText?: string
}

export const ContextInputUsage = ({
  className,
  children,
  label = "Input",
  costText,
  ...props
}: ContextInputUsageProps) => {
  const { usage } = useContextValue()
  const inputTokens = usage?.inputTokens ?? 0
  if (children) return children
  if (!inputTokens) return null

  return (
    <div
      data-slot="context-input-usage"
      className={cn("flex items-center justify-between text-body-sm", className)}
      {...props}
    >
      <span className="text-muted-foreground">{label}</span>
      <TokensWithCost costText={costText} tokens={inputTokens} />
    </div>
  )
}

export type ContextOutputUsageProps = ComponentProps<"div"> & {
  label?: string
  costText?: string
}

export const ContextOutputUsage = ({
  className,
  children,
  label = "Output",
  costText,
  ...props
}: ContextOutputUsageProps) => {
  const { usage } = useContextValue()
  const outputTokens = usage?.outputTokens ?? 0
  if (children) return children
  if (!outputTokens) return null

  return (
    <div
      data-slot="context-output-usage"
      className={cn("flex items-center justify-between text-body-sm", className)}
      {...props}
    >
      <span className="text-muted-foreground">{label}</span>
      <TokensWithCost costText={costText} tokens={outputTokens} />
    </div>
  )
}

export type ContextReasoningUsageProps = ComponentProps<"div"> & {
  label?: string
  costText?: string
}

export const ContextReasoningUsage = ({
  className,
  children,
  label = "Reasoning",
  costText,
  ...props
}: ContextReasoningUsageProps) => {
  const { usage } = useContextValue()
  const reasoningTokens = usage?.reasoningTokens ?? 0
  if (children) return children
  if (!reasoningTokens) return null

  return (
    <div
      data-slot="context-reasoning-usage"
      className={cn("flex items-center justify-between text-body-sm", className)}
      {...props}
    >
      <span className="text-muted-foreground">{label}</span>
      <TokensWithCost costText={costText} tokens={reasoningTokens} />
    </div>
  )
}

export type ContextCacheUsageProps = ComponentProps<"div"> & {
  label?: string
  costText?: string
}

export const ContextCacheUsage = ({
  className,
  children,
  label = "Cache",
  costText,
  ...props
}: ContextCacheUsageProps) => {
  const { usage } = useContextValue()
  const cacheTokens = usage?.cachedInputTokens ?? 0
  if (children) return children
  if (!cacheTokens) return null

  return (
    <div
      data-slot="context-cache-usage"
      className={cn("flex items-center justify-between text-body-sm", className)}
      {...props}
    >
      <span className="text-muted-foreground">{label}</span>
      <TokensWithCost costText={costText} tokens={cacheTokens} />
    </div>
  )
}

export type ContextContentFooterProps = ComponentProps<"div"> & {
  label?: string
}

export const ContextContentFooter = ({
  children,
  className,
  label = "Total cost",
  ...props
}: ContextContentFooterProps) => {
  const { costUsd, formatCost = defaultFormatCost } = useContextValue()
  if (!children && costUsd === undefined) return null

  return (
    <div
      data-slot="context-content-footer"
      className={cn(
        "flex w-full items-center justify-between gap-3 bg-muted/50 p-3 text-body-sm",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="text-muted-foreground">{label}</span>
          <span className="font-mono font-medium tabular-nums text-foreground">
            {costUsd !== undefined ? formatCost(costUsd) : "—"}
          </span>
        </>
      )}
    </div>
  )
}
