"use client"

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react"
import {
  Children,
  type ComponentProps,
  createContext,
  isValidElement,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/ui/tooltip"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type MessageProps = ComponentProps<"div"> & {
  from: "user" | "assistant" | "system"
}

export function Message({ from, className, ...props }: MessageProps) {
  return (
    <div
      className={cn(
        "group/message flex min-w-0 flex-col gap-1.5",
        from === "user" ? "max-w-[85%] self-end" : "self-stretch",
        className,
      )}
      data-role={from}
      data-slot="message"
      {...props}
    />
  )
}

export type MessageContentProps = ComponentProps<"div">

export function MessageContent({ className, ...props }: MessageContentProps) {
  return (
    <div
      className={cn(
        "min-w-0 wrap-break-word text-body-md",
        "group-data-[role=user]/message:rounded-md group-data-[role=user]/message:border group-data-[role=user]/message:border-border group-data-[role=user]/message:bg-secondary group-data-[role=user]/message:px-3 group-data-[role=user]/message:py-2",
        className,
      )}
      data-slot="message-content"
      {...props}
    />
  )
}

export type MessageActionsProps = ComponentProps<"div">

export function MessageActions({ className, ...props }: MessageActionsProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-1", className)}
      data-slot="message-actions"
      {...props}
    />
  )
}

export type MessageToolbarProps = ComponentProps<"div">

export function MessageToolbar({ className, ...props }: MessageToolbarProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center justify-between gap-2", className)}
      data-slot="message-toolbar"
      {...props}
    />
  )
}

export type MessageActionProps = ComponentProps<typeof Button> & {
  label?: string
  tooltip?: string
}

export function MessageAction({ label, tooltip, ...props }: MessageActionProps) {
  const button = (
    <Button aria-label={label ?? tooltip} size="icon-xs" type="button" variant="ghost" {...props} />
  )
  return tooltip ? (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={button} />
        <TooltipContent>{tooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ) : (
    button
  )
}

interface MessageBranchContextValue {
  index: number
  count: number
  setCount: (count: number) => void
  select: (index: number) => void
}

const MessageBranchContext = createContext<MessageBranchContextValue | null>(null)

function useMessageBranch() {
  const context = useContext(MessageBranchContext)
  if (!context) throw new Error("Message branch components require a MessageBranch parent")
  return context
}

function clampBranch(index: number, count: number) {
  return Math.max(0, Math.min(Number.isFinite(index) ? Math.trunc(index) : 0, count - 1))
}

export type MessageBranchProps = ComponentProps<"div"> & {
  branch?: number
  defaultBranch?: number
  onBranchChange?: (branch: number) => void
}

export function MessageBranch({
  branch,
  defaultBranch = 0,
  onBranchChange,
  children,
  className,
  ...props
}: MessageBranchProps) {
  const [registeredCount, setCount] = useState(0)
  // Direct content is available during SSR. Wrapped content registers after mounting.
  const content = (Array.isArray(children) ? children : [children]).find(
    (child): child is React.ReactElement<MessageBranchContentProps> =>
      isValidElement(child) && child.type === MessageBranchContent,
  )
  const count = content ? Children.toArray(content.props.children).length : registeredCount
  const [selected, setSelected] = useState(defaultBranch)
  const index = clampBranch(branch ?? selected, count)

  function select(next: number) {
    if (next === index) return
    if (branch === undefined) setSelected(next)
    onBranchChange?.(next)
  }

  return (
    <MessageBranchContext.Provider value={{ index: branch ?? selected, count, setCount, select }}>
      <div
        className={cn("flex min-w-0 flex-col gap-1.5", className)}
        data-slot="message-branch"
        {...props}
      >
        {children}
      </div>
    </MessageBranchContext.Provider>
  )
}

export type MessageBranchContentProps = ComponentProps<"div"> & {
  /** Renders inactive branches immediately, including during server rendering. */
  forceMount?: boolean
}

function MessageBranchPanel({
  children,
  forceMount,
  isActive,
}: {
  children: ReactNode
  forceMount: boolean
  isActive: boolean
}) {
  const shouldMount = isActive || forceMount
  const [hasMounted, setHasMounted] = useState(shouldMount)
  if (shouldMount && !hasMounted) setHasMounted(true)

  return <div hidden={!isActive}>{hasMounted ? children : null}</div>
}

export function MessageBranchContent({
  children,
  forceMount = false,
  ...props
}: MessageBranchContentProps) {
  const { index, setCount } = useMessageBranch()
  const branches = Children.toArray(children)
  const count = branches.length
  const active = clampBranch(index, count)

  useEffect(() => {
    setCount(count)
    return () => setCount(0)
  }, [count, setCount])

  return (
    <div data-slot="message-branch-content" {...props}>
      {Children.map(branches, (child, i) => (
        <MessageBranchPanel forceMount={forceMount} isActive={i === active}>
          {child}
        </MessageBranchPanel>
      ))}
    </div>
  )
}

export type MessageBranchSelectorProps = ComponentProps<"fieldset">

export function MessageBranchSelector({ className, ...props }: MessageBranchSelectorProps) {
  const { count } = useMessageBranch()
  if (count < 2) return null

  return (
    <fieldset
      aria-label="Message branches"
      className={cn("inline-flex min-w-0 items-center gap-0.5", className)}
      data-slot="message-branch-selector"
      {...props}
    />
  )
}

export type MessageBranchPreviousProps = ComponentProps<typeof Button>
export type MessageBranchNextProps = ComponentProps<typeof Button>

function MessageBranchStep({
  step,
  children,
  onClick,
  disabled,
  ...props
}: ComponentProps<typeof Button> & { step: -1 | 1 }) {
  const { index, count, select } = useMessageBranch()
  const active = clampBranch(index, count)
  const previous = step === -1
  const Icon = previous ? IconChevronLeft : IconChevronRight
  return (
    <Button
      aria-label={previous ? "Previous response" : "Next response"}
      size="icon-xs"
      type="button"
      variant="ghost"
      {...props}
      disabled={disabled || count < 2}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) select((active + step + count) % count)
      }}
    >
      {children ?? <Icon aria-hidden className="rtl:rotate-180" />}
    </Button>
  )
}

export function MessageBranchPrevious(props: MessageBranchPreviousProps) {
  return <MessageBranchStep step={-1} {...props} />
}

export function MessageBranchNext(props: MessageBranchNextProps) {
  return <MessageBranchStep step={1} {...props} />
}

export type MessageBranchPageProps = ComponentProps<"span">

export function MessageBranchPage({ className, children, ...props }: MessageBranchPageProps) {
  const { index, count } = useMessageBranch()
  return (
    <span
      aria-live="polite"
      className={cn("px-1 text-body-sm text-muted-foreground tabular-nums", className)}
      data-slot="message-branch-page"
      {...props}
    >
      {children ?? `${count ? clampBranch(index, count) + 1 : 0} of ${count}`}
    </span>
  )
}
