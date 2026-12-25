"use client"

import { IconBrain, IconCircleDot, type Icon as TablerIcon } from "@tabler/icons-react"
import {
  type ComponentProps,
  createContext,
  memo,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import type { CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

interface ChainOfThoughtContextValue {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const ChainOfThoughtContext = createContext<ChainOfThoughtContextValue | null>(null)

const useChainOfThought = () => {
  const context = useContext(ChainOfThoughtContext)
  if (!context) {
    throw new Error("ChainOfThought components must be used within ChainOfThought")
  }
  return context
}

export type ChainOfThoughtProps = ComponentProps<"div"> & {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export const ChainOfThought = memo(
  ({
    className,
    open,
    defaultOpen = false,
    onOpenChange,
    children,
    ...props
  }: ChainOfThoughtProps) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
    const isOpen = open ?? uncontrolledOpen

    const setIsOpen = useCallback(
      (next: boolean) => {
        if (open === undefined) setUncontrolledOpen(next)
        onOpenChange?.(next)
      },
      [open, onOpenChange],
    )

    const contextValue = useMemo(() => ({ isOpen, setIsOpen }), [isOpen, setIsOpen])

    return (
      <ChainOfThoughtContext.Provider value={contextValue}>
        <Trace className={className} {...props}>
          <TraceCollapsible data-slot="chain-of-thought" open={isOpen} onOpenChange={setIsOpen}>
            {children}
          </TraceCollapsible>
        </Trace>
      </ChainOfThoughtContext.Provider>
    )
  },
)

export type ChainOfThoughtHeaderProps = ComponentProps<typeof CollapsibleTrigger>

export const ChainOfThoughtHeader = memo(
  ({ className, children, ...props }: ChainOfThoughtHeaderProps) => {
    useChainOfThought()

    return (
      <TraceCollapsibleTrigger data-slot="chain-of-thought-header" className={className} {...props}>
        <TraceLine>
          <TraceIcon>
            <IconBrain />
          </TraceIcon>
          <TraceTitle>{children ?? "Chain of Thought"}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
    )
  },
)

export type ChainOfThoughtStepProps = ComponentProps<"div"> & {
  icon?: TablerIcon
  label: ReactNode
  description?: ReactNode
  status?: "complete" | "active" | "pending"
}

const stepTraceStatus: Record<
  NonNullable<ChainOfThoughtStepProps["status"]>,
  "running" | "pending" | undefined
> = {
  complete: undefined,
  active: "running",
  pending: "pending",
}

export const ChainOfThoughtStep = memo(
  ({
    className,
    icon: Icon = IconCircleDot,
    label,
    description,
    status = "complete",
    children,
    ...props
  }: ChainOfThoughtStepProps) => (
    <div
      data-slot="chain-of-thought-step"
      data-status={status}
      className={cn("flex min-w-0 flex-col gap-1.5", className)}
      {...props}
    >
      <TraceLine status={stepTraceStatus[status]}>
        <TraceIcon>
          <Icon />
        </TraceIcon>
        <TraceTitle>{label}</TraceTitle>
      </TraceLine>
      {(description || children) && (
        <div className="ms-[calc(--spacing(2)-1px)] flex min-w-0 flex-col gap-2 border-s border-border ps-4 text-body-sm text-muted-foreground">
          {description && <div>{description}</div>}
          {children}
        </div>
      )}
    </div>
  ),
)

export type ChainOfThoughtSearchResultsProps = ComponentProps<"div">

export const ChainOfThoughtSearchResults = memo(
  ({ className, ...props }: ChainOfThoughtSearchResultsProps) => (
    <div
      data-slot="chain-of-thought-search-results"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  ),
)

export type ChainOfThoughtSearchResultProps = ComponentProps<typeof Badge>

export const ChainOfThoughtSearchResult = memo(
  ({ className, children, ...props }: ChainOfThoughtSearchResultProps) => (
    <Badge
      data-slot="chain-of-thought-search-result"
      className={className}
      variant="secondary"
      {...props}
    >
      {children}
    </Badge>
  ),
)

export type ChainOfThoughtContentProps = ComponentProps<typeof CollapsibleContent>

export const ChainOfThoughtContent = memo(
  ({ className, children, ...props }: ChainOfThoughtContentProps) => {
    useChainOfThought()

    return (
      <TraceCollapsibleContent
        data-slot="chain-of-thought-content"
        className={typeof className === "string" ? className : undefined}
        {...props}
      >
        <div className="flex flex-col gap-3">{children}</div>
      </TraceCollapsibleContent>
    )
  },
)

export type ChainOfThoughtImageProps = ComponentProps<"div"> & {
  caption?: string
}

export const ChainOfThoughtImage = memo(
  ({ className, children, caption, ...props }: ChainOfThoughtImageProps) => (
    <div
      data-slot="chain-of-thought-image"
      className={cn("mt-2 flex flex-col gap-2", className)}
      {...props}
    >
      <div className="relative flex max-h-[22rem] items-center justify-center overflow-hidden rounded-lg border border-border bg-muted p-3">
        {children}
      </div>
      {caption && <p className="text-body-sm text-muted-foreground">{caption}</p>}
    </div>
  ),
)

ChainOfThought.displayName = "ChainOfThought"
ChainOfThoughtHeader.displayName = "ChainOfThoughtHeader"
ChainOfThoughtStep.displayName = "ChainOfThoughtStep"
ChainOfThoughtSearchResults.displayName = "ChainOfThoughtSearchResults"
ChainOfThoughtSearchResult.displayName = "ChainOfThoughtSearchResult"
ChainOfThoughtContent.displayName = "ChainOfThoughtContent"
ChainOfThoughtImage.displayName = "ChainOfThoughtImage"
