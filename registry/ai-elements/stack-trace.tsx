"use client"

import { IconAlertTriangle, IconCheck, IconChevronDown, IconCopy } from "@tabler/icons-react"
import {
  type ComponentProps,
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

export interface StackFrame {
  raw: string
  functionName: string | null
  filePath: string | null
  lineNumber: number | null
  columnNumber: number | null
  isInternal: boolean
}

export interface ParsedStackTrace {
  errorType: string | null
  errorMessage: string
  frames: StackFrame[]
  raw: string
}

const STACK_FRAME_WITH_PARENS_REGEX = /^at\s+(.+?)\s+\((.+):(\d+):(\d+)\)$/
const STACK_FRAME_WITHOUT_PARENS_REGEX = /^at\s+(.+):(\d+):(\d+)$/
const ERROR_HEADER_REGEX = /^(\w+Error|\w+Exception|Error):\s*(.*)$/

const isInternalPath = (filePath: string) =>
  filePath.includes("node_modules") ||
  filePath.startsWith("node:") ||
  filePath.includes("<anonymous>")

const parseStackFrame = (line: string): StackFrame => {
  const trimmed = line.trim()
  const withParens = trimmed.match(STACK_FRAME_WITH_PARENS_REGEX)
  if (withParens) {
    const [, fn, filePath, lineStr, colStr] = withParens
    return {
      raw: trimmed,
      functionName: fn ?? null,
      filePath: filePath ?? null,
      lineNumber: lineStr ? Number.parseInt(lineStr, 10) : null,
      columnNumber: colStr ? Number.parseInt(colStr, 10) : null,
      isInternal: filePath ? isInternalPath(filePath) : false,
    }
  }

  const withoutParens = trimmed.match(STACK_FRAME_WITHOUT_PARENS_REGEX)
  if (withoutParens) {
    const [, filePath, lineStr, colStr] = withoutParens
    return {
      raw: trimmed,
      functionName: null,
      filePath: filePath ?? null,
      lineNumber: lineStr ? Number.parseInt(lineStr, 10) : null,
      columnNumber: colStr ? Number.parseInt(colStr, 10) : null,
      isInternal: filePath ? isInternalPath(filePath) : false,
    }
  }

  return {
    raw: trimmed,
    functionName: null,
    filePath: null,
    lineNumber: null,
    columnNumber: null,
    isInternal: trimmed.includes("node_modules") || trimmed.includes("node:"),
  }
}

export const parseStackTrace = (trace: string): ParsedStackTrace => {
  const lines = trace.split("\n").filter((line) => line.trim().length > 0)
  if (lines.length === 0) {
    return { errorType: null, errorMessage: "", frames: [], raw: trace }
  }

  const firstLine = lines[0]?.trim() ?? ""
  const headerMatch = firstLine.match(ERROR_HEADER_REGEX)
  const errorType = headerMatch ? (headerMatch[1] ?? null) : null
  const errorMessage = headerMatch ? (headerMatch[2] ?? "") : firstLine
  const frameLines = lines.slice(1).filter((line) => line.trim().startsWith("at "))

  return {
    errorType,
    errorMessage,
    frames: frameLines.map(parseStackFrame),
    raw: trace,
  }
}

interface StackTraceContextValue {
  trace: ParsedStackTrace
  rawTrace: string
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  onFilePathClick?: (filePath: string, line?: number, column?: number) => void
}

const StackTraceContext = createContext<StackTraceContextValue | null>(null)

const useStackTrace = () => {
  const context = useContext(StackTraceContext)
  if (!context) {
    throw new Error("StackTrace components must be used within StackTrace")
  }
  return context
}

export type StackTraceProps = ComponentProps<"div"> & {
  trace: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onFilePathClick?: (filePath: string, line?: number, column?: number) => void
}

export const StackTrace = memo(
  ({
    trace,
    className,
    open,
    defaultOpen = false,
    onOpenChange,
    onFilePathClick,
    children,
    ...props
  }: StackTraceProps) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
    const isOpen = open ?? uncontrolledOpen
    const setIsOpen = useCallback(
      (next: boolean) => {
        if (open === undefined) setUncontrolledOpen(next)
        onOpenChange?.(next)
      },
      [open, onOpenChange],
    )
    const parsedTrace = useMemo(() => parseStackTrace(trace), [trace])

    const contextValue = useMemo(
      () => ({ trace: parsedTrace, rawTrace: trace, isOpen, setIsOpen, onFilePathClick }),
      [parsedTrace, trace, isOpen, setIsOpen, onFilePathClick],
    )

    return (
      <StackTraceContext.Provider value={contextValue}>
        <div
          data-slot="stack-trace"
          className={cn(
            "not-prose w-full overflow-hidden rounded-lg border border-border bg-card font-mono text-body-sm",
            className,
          )}
          {...props}
        >
          <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            {children}
          </Collapsible>
        </div>
      </StackTraceContext.Provider>
    )
  },
)

export type StackTraceHeaderProps = ComponentProps<"div">

export const StackTraceHeader = memo(({ className, children, ...props }: StackTraceHeaderProps) => (
  <div
    data-slot="stack-trace-header"
    className={cn(
      "relative flex w-full items-center justify-between gap-3 bg-muted/50 px-3 py-2 transition-colors hover:bg-accent/50",
      className,
    )}
    {...props}
  >
    {children}
  </div>
))

export type StackTraceErrorProps = ComponentProps<typeof CollapsibleTrigger>

export const StackTraceError = memo(({ className, children, ...props }: StackTraceErrorProps) => (
  <CollapsibleTrigger
    data-slot="stack-trace-error"
    className={(state) =>
      cn(
        "flex min-w-0 flex-1 cursor-pointer items-center gap-2 overflow-hidden text-start outline-none after:absolute after:inset-0 after:content-[''] focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20",
        typeof className === "function" ? className(state) : className,
      )
    }
    {...props}
  >
    <IconAlertTriangle aria-hidden className="size-4 shrink-0 text-destructive" />
    {children}
  </CollapsibleTrigger>
))

export type StackTraceErrorTypeProps = ComponentProps<"span">

export const StackTraceErrorType = memo(
  ({ className, children, ...props }: StackTraceErrorTypeProps) => {
    const { trace } = useStackTrace()
    return (
      <span
        data-slot="stack-trace-error-type"
        className={cn("shrink-0 font-semibold text-destructive", className)}
        {...props}
      >
        {children ?? trace.errorType}
      </span>
    )
  },
)

export type StackTraceErrorMessageProps = ComponentProps<"span">

export const StackTraceErrorMessage = memo(
  ({ className, children, ...props }: StackTraceErrorMessageProps) => {
    const { trace } = useStackTrace()
    return (
      <span
        data-slot="stack-trace-error-message"
        className={cn("truncate text-foreground", className)}
        {...props}
      >
        {children ?? trace.errorMessage}
      </span>
    )
  },
)

export type StackTraceActionsProps = ComponentProps<"div">

export const StackTraceActions = memo(
  ({ className, children, ...props }: StackTraceActionsProps) => (
    <div
      data-slot="stack-trace-actions"
      role="toolbar"
      className={cn(
        "pointer-events-none relative z-10 flex shrink-0 items-center gap-1 [&_a]:pointer-events-auto [&_button]:pointer-events-auto",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
)

export type StackTraceCopyButtonProps = Omit<ComponentProps<typeof Button>, "onCopy"> & {
  onCopy?: () => void
  onError?: (error: Error) => void
  timeout?: number
}

export const StackTraceCopyButton = memo(
  ({
    onCopy,
    onError,
    timeout = 2000,
    className,
    children,
    ...props
  }: StackTraceCopyButtonProps) => {
    const [isCopied, setIsCopied] = useState(false)
    const { rawTrace } = useStackTrace()
    const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
    const mountedRef = useRef(true)

    useEffect(() => {
      mountedRef.current = true
      return () => {
        mountedRef.current = false
        clearTimeout(timerRef.current)
      }
    }, [])

    const copyToClipboard = useCallback(async () => {
      if (typeof window === "undefined" || !navigator?.clipboard?.writeText) {
        onError?.(new Error("Clipboard API not available"))
        return
      }
      try {
        await navigator.clipboard.writeText(rawTrace)
        if (!mountedRef.current) return
        setIsCopied(true)
        onCopy?.()
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(() => {
          if (mountedRef.current) setIsCopied(false)
        }, timeout)
      } catch (error) {
        onError?.(error as Error)
      }
    }, [rawTrace, onCopy, onError, timeout])

    const Icon = isCopied ? IconCheck : IconCopy

    return (
      <Button
        aria-label="Copy stack trace"
        data-slot="stack-trace-copy-button"
        className={cn("size-7", className)}
        onClick={copyToClipboard}
        size="icon-xs"
        type="button"
        variant="ghost"
        {...props}
      >
        {children ?? <Icon aria-hidden className="size-3.5" />}
      </Button>
    )
  },
)

export type StackTraceExpandButtonProps = ComponentProps<"div">

export const StackTraceExpandButton = memo(
  ({ className, ...props }: StackTraceExpandButtonProps) => {
    const { isOpen } = useStackTrace()
    return (
      <div
        aria-hidden="true"
        data-slot="stack-trace-expand-button"
        className={cn("flex size-7 items-center justify-center text-muted-foreground", className)}
        {...props}
      >
        <IconChevronDown
          aria-hidden
          className={cn(
            "size-4 transition-transform motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
        />
      </div>
    )
  },
)

export type StackTraceContentProps = ComponentProps<typeof CollapsibleContent> & {
  maxHeight?: number
}

export const StackTraceContent = memo(
  ({ className, maxHeight = 400, children, ...props }: StackTraceContentProps) => (
    <CollapsibleContent
      data-slot="stack-trace-content"
      className={(state) =>
        cn(
          "overflow-auto border-t border-border bg-muted/20",
          typeof className === "function" ? className(state) : className,
        )
      }
      style={{ maxHeight }}
      {...props}
    >
      {children}
    </CollapsibleContent>
  ),
)

export type StackTraceFramesProps = ComponentProps<"div"> & {
  showInternalFrames?: boolean
  emptyLabel?: string
}

export const StackTraceFrames = memo(
  ({
    className,
    showInternalFrames = true,
    emptyLabel = "No stack frames",
    ...props
  }: StackTraceFramesProps) => {
    const { trace, onFilePathClick } = useStackTrace()
    const framesToShow = showInternalFrames
      ? trace.frames
      : trace.frames.filter((frame) => !frame.isInternal)

    const counts = new Map<string, number>()
    const keyedFrames = framesToShow.map((frame) => {
      const seen = counts.get(frame.raw) ?? 0
      counts.set(frame.raw, seen + 1)
      return { frame, key: seen === 0 ? frame.raw : `${frame.raw}#${seen}` }
    })

    return (
      <div
        data-slot="stack-trace-frames"
        className={cn("flex flex-col gap-1 p-3", className)}
        {...props}
      >
        {keyedFrames.map(({ frame, key }) => (
          <div
            key={key}
            className={cn(
              "text-body-sm leading-relaxed",
              frame.isInternal ? "text-muted-foreground/60" : "text-foreground",
            )}
          >
            <span className="text-muted-foreground">at </span>
            {frame.functionName && <span className="me-1">{frame.functionName}</span>}
            {frame.filePath ? (
              <button
                type="button"
                className={cn(
                  "rounded-sm text-start underline-offset-2 outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 disabled:cursor-default",
                  onFilePathClick
                    ? "cursor-pointer text-info hover:underline"
                    : "text-muted-foreground",
                )}
                disabled={!onFilePathClick}
                onClick={() =>
                  frame.filePath &&
                  onFilePathClick?.(
                    frame.filePath,
                    frame.lineNumber ?? undefined,
                    frame.columnNumber ?? undefined,
                  )
                }
              >
                ({frame.filePath}
                {frame.lineNumber !== null ? `:${frame.lineNumber}` : ""}
                {frame.columnNumber !== null ? `:${frame.columnNumber}` : ""})
              </button>
            ) : (
              <span>{frame.raw.replace(/^at\s+/, "")}</span>
            )}
          </div>
        ))}
        {framesToShow.length === 0 && (
          <div className="text-body-sm text-muted-foreground">{emptyLabel}</div>
        )}
      </div>
    )
  },
)

StackTrace.displayName = "StackTrace"
StackTraceHeader.displayName = "StackTraceHeader"
StackTraceError.displayName = "StackTraceError"
StackTraceErrorType.displayName = "StackTraceErrorType"
StackTraceErrorMessage.displayName = "StackTraceErrorMessage"
StackTraceActions.displayName = "StackTraceActions"
StackTraceCopyButton.displayName = "StackTraceCopyButton"
StackTraceExpandButton.displayName = "StackTraceExpandButton"
StackTraceContent.displayName = "StackTraceContent"
StackTraceFrames.displayName = "StackTraceFrames"
