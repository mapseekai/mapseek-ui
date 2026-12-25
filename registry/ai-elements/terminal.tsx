"use client"

import { IconCheck, IconCopy, IconTerminal2, IconTrash } from "@tabler/icons-react"
import {
  type ComponentProps,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Shimmer } from "./shimmer"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

interface TerminalContextType {
  output: string
  isStreaming: boolean
  autoScroll: boolean
  onClear?: () => void
}

const TerminalContext = createContext<TerminalContextType>({
  output: "",
  isStreaming: false,
  autoScroll: true,
})

// biome-ignore lint/suspicious/noControlCharactersInRegex: Match ANSI SGR escape sequences.
const ANSI_CODE_REGEX = /\u001B\[([0-9;]*)m/g

const ANSI_COLOR_CLASS: Record<number, string> = {
  30: "text-muted-foreground",
  31: "text-destructive",
  32: "text-primary",
  33: "text-warning",
  34: "text-info",
  35: "text-cat-5",
  36: "text-info",
  37: "text-foreground",
  90: "text-muted-foreground",
  91: "text-destructive",
  92: "text-primary",
  93: "text-warning",
  94: "text-info",
  95: "text-cat-5",
  96: "text-info",
  97: "text-foreground",
}

function renderAnsi(text: string): ReactNode[] {
  const segments: ReactNode[] = []
  let lastIndex = 0
  let colorClass = ""
  let bold = false
  let italic = false
  let underline = false
  let key = 0

  const pushText = (chunk: string) => {
    if (!chunk) return
    const className = cn(
      colorClass,
      bold && "font-semibold",
      italic && "italic",
      underline && "underline",
    )
    if (className) {
      segments.push(
        <span key={key++} className={className}>
          {chunk}
        </span>,
      )
    } else {
      segments.push(chunk)
    }
  }

  for (const match of text.matchAll(ANSI_CODE_REGEX)) {
    const start = match.index ?? 0
    if (start > lastIndex) pushText(text.slice(lastIndex, start))
    const rawCodes = match[1]
    const codes = rawCodes ? rawCodes.split(";").map((part) => Number.parseInt(part, 10) || 0) : [0]
    for (const code of codes) {
      if (code === 0) {
        colorClass = ""
        bold = false
        italic = false
        underline = false
      } else if (code === 1) bold = true
      else if (code === 3) italic = true
      else if (code === 4) underline = true
      else if (code === 22) bold = false
      else if (code === 23) italic = false
      else if (code === 24) underline = false
      else if (code === 39) colorClass = ""
      else if (ANSI_COLOR_CLASS[code]) colorClass = ANSI_COLOR_CLASS[code]
    }
    lastIndex = start + match[0].length
  }

  if (lastIndex < text.length) pushText(text.slice(lastIndex))
  return segments
}

export type TerminalProps = HTMLAttributes<HTMLDivElement> & {
  output: string
  isStreaming?: boolean
  autoScroll?: boolean
  onClear?: () => void
}

export const Terminal = ({
  output,
  isStreaming = false,
  autoScroll = true,
  onClear,
  className,
  children,
  ...props
}: TerminalProps) => {
  const contextValue = useMemo(
    () => ({ output, isStreaming, autoScroll, onClear }),
    [output, isStreaming, autoScroll, onClear],
  )

  return (
    <TerminalContext.Provider value={contextValue}>
      <div
        data-slot="terminal"
        className={cn(
          "flex flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground",
          className,
        )}
        {...props}
      >
        {children ?? (
          <>
            <TerminalHeader>
              <TerminalTitle />
              <div className="flex items-center gap-1">
                <TerminalStatus />
                <TerminalActions>
                  <TerminalCopyButton />
                  {onClear && <TerminalClearButton />}
                </TerminalActions>
              </div>
            </TerminalHeader>
            <TerminalContent />
          </>
        )}
      </div>
    </TerminalContext.Provider>
  )
}

export type TerminalHeaderProps = HTMLAttributes<HTMLDivElement>

export const TerminalHeader = ({ className, children, ...props }: TerminalHeaderProps) => (
  <div
    data-slot="terminal-header"
    className={cn(
      "flex items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2",
      className,
    )}
    {...props}
  >
    {children}
  </div>
)

export type TerminalTitleProps = HTMLAttributes<HTMLDivElement>

export const TerminalTitle = ({ className, children, ...props }: TerminalTitleProps) => (
  <div
    data-slot="terminal-title"
    className={cn(
      "flex items-center gap-2 font-mono text-body-sm text-muted-foreground",
      className,
    )}
    {...props}
  >
    <IconTerminal2 aria-hidden className="size-4 shrink-0" />
    <span>{children ?? "Terminal"}</span>
  </div>
)

export type TerminalStatusProps = HTMLAttributes<HTMLDivElement>

export const TerminalStatus = ({ className, children, ...props }: TerminalStatusProps) => {
  const { isStreaming } = useContext(TerminalContext)
  if (!isStreaming) return null

  return (
    <div
      data-slot="terminal-status"
      className={cn("flex items-center gap-2 text-body-sm text-muted-foreground", className)}
      {...props}
    >
      {children ?? <Shimmer>Running...</Shimmer>}
    </div>
  )
}

export type TerminalActionsProps = HTMLAttributes<HTMLDivElement>

export const TerminalActions = ({ className, children, ...props }: TerminalActionsProps) => (
  <div data-slot="terminal-actions" className={cn("flex items-center gap-1", className)} {...props}>
    {children}
  </div>
)

export type TerminalCopyButtonProps = Omit<ComponentProps<typeof Button>, "onCopy"> & {
  onCopy?: () => void
  onError?: (error: Error) => void
  timeout?: number
}

export const TerminalCopyButton = ({
  onCopy,
  onError,
  timeout = 2000,
  children,
  className,
  ...props
}: TerminalCopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false)
  const { output } = useContext(TerminalContext)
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
      await navigator.clipboard.writeText(output.replace(ANSI_CODE_REGEX, ""))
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
  }, [output, onCopy, onError, timeout])

  const Icon = isCopied ? IconCheck : IconCopy

  return (
    <Button
      aria-label="Copy terminal output"
      data-slot="terminal-copy-button"
      className={cn("size-7 shrink-0", className)}
      onClick={copyToClipboard}
      size="icon-xs"
      tone="muted"
      type="button"
      variant="ghost"
      {...props}
    >
      {children ?? <Icon aria-hidden className="size-3.5" />}
    </Button>
  )
}

export type TerminalClearButtonProps = ComponentProps<typeof Button>

export const TerminalClearButton = ({
  children,
  className,
  ...props
}: TerminalClearButtonProps) => {
  const { onClear } = useContext(TerminalContext)
  if (!onClear) return null

  return (
    <Button
      aria-label="Clear terminal output"
      data-slot="terminal-clear-button"
      className={cn("size-7 shrink-0", className)}
      onClick={onClear}
      size="icon-xs"
      tone="muted"
      type="button"
      variant="ghost"
      {...props}
    >
      {children ?? <IconTrash aria-hidden className="size-3.5" />}
    </Button>
  )
}

export type TerminalContentProps = HTMLAttributes<HTMLDivElement>

export const TerminalContent = ({ className, children, ...props }: TerminalContentProps) => {
  const { output, isStreaming, autoScroll } = useContext(TerminalContext)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (autoScroll && containerRef.current && output.length > 0) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [output, autoScroll])

  const renderedOutput = useMemo(() => renderAnsi(output), [output])

  return (
    <div
      data-slot="terminal-content"
      aria-busy={isStreaming || undefined}
      className={cn(
        "max-h-96 overflow-auto bg-muted/20 p-3 font-mono text-body-sm leading-relaxed",
        className,
      )}
      ref={containerRef}
      {...props}
    >
      {children ?? (
        <pre className="whitespace-pre-wrap wrap-break-word text-foreground">
          {renderedOutput}
          {isStreaming && (
            <span
              aria-hidden
              className="ms-0.5 inline-block h-3.5 w-1.5 bg-foreground align-middle motion-safe:animate-pulse"
            />
          )}
        </pre>
      )}
    </div>
  )
}
