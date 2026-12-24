"use client"

import {
  IconBrain,
  IconChevronDown,
  IconCircleDot,
  type Icon as TablerIcon,
} from "@tabler/icons-react"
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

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
        <div
          data-slot="chain-of-thought"
          className={cn("not-prose flex w-full flex-col gap-4", className)}
          {...props}
        >
          {children}
        </div>
      </ChainOfThoughtContext.Provider>
    )
  },
)

export type ChainOfThoughtHeaderProps = ComponentProps<typeof CollapsibleTrigger>

export const ChainOfThoughtHeader = memo(
  ({ className, children, ...props }: ChainOfThoughtHeaderProps) => {
    const { isOpen, setIsOpen } = useChainOfThought()

    return (
      <Collapsible onOpenChange={setIsOpen} open={isOpen}>
        <CollapsibleTrigger
          data-slot="chain-of-thought-header"
          className={(state) =>
            cn(
              "flex w-full items-center gap-2 text-body-md text-muted-foreground transition-colors hover:text-foreground cursor-pointer",
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          <IconBrain aria-hidden className="size-4 shrink-0" />
          <span className="flex-1 text-start">{children ?? "Chain of Thought"}</span>
          <IconChevronDown
            aria-hidden
            className={cn(
              "size-4 shrink-0 motion-safe:transition-transform",
              isOpen ? "rotate-180" : "rotate-0",
            )}
          />
        </CollapsibleTrigger>
      </Collapsible>
    )
  },
)

export type ChainOfThoughtStepProps = ComponentProps<"div"> & {
  icon?: TablerIcon
  label: ReactNode
  description?: ReactNode
  status?: "complete" | "active" | "pending"
}

const stepStatusStyles: Record<NonNullable<ChainOfThoughtStepProps["status"]>, string> = {
  complete: "text-muted-foreground",
  active: "text-foreground",
  pending: "text-muted-foreground/50",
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
      className={cn("flex gap-2 text-body-md", stepStatusStyles[status], className)}
      {...props}
    >
      <div className="relative mt-0.5 shrink-0">
        <Icon aria-hidden className="size-4" />
        <div className="absolute top-6 bottom-0 left-1/2 -mx-px w-px bg-border" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 overflow-hidden">
        <div>{label}</div>
        {description && <div className="text-body-sm text-muted-foreground">{description}</div>}
        {children}
      </div>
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
    const { isOpen } = useChainOfThought()

    return (
      <Collapsible open={isOpen}>
        <CollapsibleContent
          data-slot="chain-of-thought-content"
          className={(state) =>
            cn(
              "mt-2 flex flex-col gap-3 outline-none",
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          {children}
        </CollapsibleContent>
      </Collapsible>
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
