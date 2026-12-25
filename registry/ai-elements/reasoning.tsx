"use client"

import { IconBrain } from "@tabler/icons-react"
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import type { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
interface ReasoningContextValue {
  duration?: number
  isOpen: boolean
  isStreaming: boolean
}

const ReasoningContext = createContext<ReasoningContextValue | null>(null)

export function useReasoning() {
  const context = useContext(ReasoningContext)
  if (!context) throw new Error("Reasoning components require a Reasoning parent")
  return context
}

export type ReasoningProps = Omit<ComponentProps<typeof Collapsible>, "onOpenChange"> & {
  onOpenChange?: (open: boolean) => void
  isStreaming?: boolean
  duration?: number
  autoCloseDelay?: number | false
}

export function Reasoning({
  className,
  isStreaming = false,
  duration,
  open,
  defaultOpen,
  onOpenChange,
  autoCloseDelay = 1000,
  children,
  ...props
}: ReasoningProps) {
  const [expanded, setExpanded] = useState(defaultOpen ?? isStreaming)
  const [completion, setCompletion] = useState<{ at: number; duration: number }>()
  const [skipAutoClose, setSkipAutoClose] = useState(false)
  const startedAt = useRef<number | null>(null)
  const isOpen = open ?? expanded

  const requestOpenChange = useCallback(
    (next: boolean) => {
      onOpenChange?.(next)
      if (open === undefined) setExpanded(next)
    },
    [onOpenChange, open],
  )

  useEffect(() => {
    if (isStreaming) {
      if (startedAt.current !== null) return
      startedAt.current = Date.now()
      setCompletion(undefined)
      setSkipAutoClose(false)
      if (defaultOpen !== false && !isOpen) requestOpenChange(true)
      return
    }

    if (startedAt.current === null) return
    const at = Date.now()
    setCompletion({ at, duration: Math.max(1, Math.ceil((at - startedAt.current) / 1000)) })
    startedAt.current = null
  }, [defaultOpen, isOpen, isStreaming, requestOpenChange])

  useEffect(() => {
    if (isStreaming || !isOpen || !completion || skipAutoClose || autoCloseDelay === false) return

    const timer = setTimeout(
      () => {
        setSkipAutoClose(true)
        requestOpenChange(false)
      },
      Math.max(0, completion.at + autoCloseDelay - Date.now()),
    )
    return () => clearTimeout(timer)
  }, [autoCloseDelay, completion, isOpen, isStreaming, requestOpenChange, skipAutoClose])

  return (
    <ReasoningContext.Provider
      value={{ duration: duration ?? completion?.duration, isOpen, isStreaming }}
    >
      <TraceCollapsible
        className={(state) =>
          cn("min-w-0", typeof className === "function" ? className(state) : className)
        }
        data-slot="reasoning"
        {...props}
        onOpenChange={(next) => {
          requestOpenChange(next)
          setSkipAutoClose(true)
        }}
        open={isOpen}
      >
        {children}
      </TraceCollapsible>
    </ReasoningContext.Provider>
  )
}

export type ReasoningTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  getThinkingMessage?: (isStreaming: boolean, duration?: number) => ReactNode
}

function thinkingMessage(isStreaming: boolean, duration?: number) {
  if (isStreaming) return "Thinking…"
  if (duration === undefined) return "Reasoning"
  return `Thought for ${duration} ${duration === 1 ? "second" : "seconds"}`
}

export function ReasoningTrigger({
  className,
  children,
  getThinkingMessage = thinkingMessage,
  ...props
}: ReasoningTriggerProps) {
  const { isStreaming, duration } = useReasoning()
  return (
    <TraceCollapsibleTrigger
      className={(state) =>
        cn(
          "group/reasoning-trigger",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="reasoning-trigger"
      {...props}
    >
      {children ?? (
        <TraceLine status={isStreaming ? "running" : undefined}>
          <TraceIcon>
            <IconBrain />
          </TraceIcon>
          <TraceTitle>{getThinkingMessage(isStreaming, duration)}</TraceTitle>
        </TraceLine>
      )}
    </TraceCollapsibleTrigger>
  )
}

export type ReasoningContentProps = ComponentProps<typeof CollapsibleContent> & {
  renderContent?: (text: string) => ReactNode
}

export function ReasoningContent({ children, renderContent, ...props }: ReasoningContentProps) {
  let content = children
  if (typeof children === "string") {
    content = renderContent ? (
      renderContent(children)
    ) : (
      <div className="whitespace-pre-wrap">{children}</div>
    )
  }
  return (
    <TraceCollapsibleContent data-slot="reasoning-content" {...props}>
      {content}
    </TraceCollapsibleContent>
  )
}
