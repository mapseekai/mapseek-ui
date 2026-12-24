"use client"

import { IconCheck, IconCopy } from "@tabler/icons-react"
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import type { ThemedToken } from "shiki/core"
import type { BundledLanguage } from "shiki/langs"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
const CodeBlockContext = createContext<string | null>(null)

export type CodeBlockProps = ComponentProps<"div"> & {
  code: string
  language: string
  showLineNumbers?: boolean
  retryLabel?: string
}

interface HighlightResult {
  code: string
  language: string
  attempt: number
  lines?: ThemedToken[][]
}

export function CodeBlock({
  className,
  code,
  language,
  showLineNumbers,
  retryLabel = "Retry highlighting",
  children,
  ...props
}: CodeBlockProps) {
  const [highlight, setHighlight] = useState<HighlightResult>()
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const lang = language.trim().toLowerCase()
    if (!code || !lang || lang === "text" || lang === "plaintext") return

    let current = true
    const loadHighlight = async () => {
      const { bundledLanguages, codeToTokens } = await import("./code-block-shiki")
      if (!current) return
      if (!Object.hasOwn(bundledLanguages, lang)) {
        setHighlight(undefined)
        return
      }

      const { tokens } = await codeToTokens(code.replace(/\r\n?/g, "\n"), {
        lang: lang as BundledLanguage,
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
      })
      if (current) setHighlight({ code, language, attempt, lines: tokens })
    }

    void loadHighlight().catch(() => {
      if (current) setHighlight({ code, language, attempt })
    })
    return () => {
      current = false
    }
  }, [attempt, code, language])

  const result = highlight?.code === code && highlight.language === language ? highlight : undefined
  const lines = result?.lines ?? code.split(/\r\n|\r|\n/)

  return (
    <CodeBlockContext.Provider value={code}>
      <div
        className={cn(
          "min-w-0 overflow-hidden rounded-lg border border-border bg-muted/50",
          className,
        )}
        data-language={language}
        data-slot="code-block"
        {...props}
      >
        {children}
        <pre className="p-3 text-start wrap-anywhere text-body-sm whitespace-pre-wrap" dir="ltr">
          <code>
            {lines.map((line, index) => {
              const number = index + 1
              return (
                <span data-line={number} key={number}>
                  {showLineNumbers && (
                    <span
                      aria-hidden
                      className="inline-block min-w-[3ch] select-none pe-3 text-muted-foreground"
                    >
                      {number}
                    </span>
                  )}
                  {typeof line === "string"
                    ? line
                    : line.map((token) => (
                        <span
                          className="text-(--shiki-light) dark:text-(--shiki-dark)"
                          key={token.offset}
                          style={token.htmlStyle as CSSProperties}
                        >
                          {token.content}
                        </span>
                      ))}
                  {number < lines.length && "\n"}
                </span>
              )
            })}
          </code>
        </pre>
        {result && !result.lines && (
          <Button
            className="ms-2 mb-2"
            data-slot="code-block-retry"
            disabled={result.attempt !== attempt}
            onClick={() => setAttempt((previous) => previous + 1)}
            size="xs"
            type="button"
            variant="ghost"
          >
            {retryLabel}
          </Button>
        )}
      </div>
    </CodeBlockContext.Provider>
  )
}

export type CodeBlockHeaderProps = ComponentProps<"div">

export function CodeBlockHeader({ className, ...props }: CodeBlockHeaderProps) {
  return (
    <div
      className={cn(
        "flex min-h-8 items-center justify-between gap-2 border-b border-border px-2",
        className,
      )}
      data-slot="code-block-header"
      {...props}
    />
  )
}

export type CodeBlockTitleProps = ComponentProps<"div">

export function CodeBlockTitle({ className, ...props }: CodeBlockTitleProps) {
  return (
    <div
      className={cn("min-w-0 truncate text-body-sm-medium", className)}
      data-slot="code-block-title"
      {...props}
    />
  )
}

export type CodeBlockActionsProps = ComponentProps<"div">

export function CodeBlockActions({ className, ...props }: CodeBlockActionsProps) {
  return (
    <div
      className={cn("ms-auto flex items-center gap-1", className)}
      data-slot="code-block-actions"
      {...props}
    />
  )
}

export type CodeBlockCopyButtonProps = Omit<ComponentProps<typeof Button>, "onCopy" | "onError"> & {
  copiedLabel?: string
  copyErrorLabel?: string
  onCopy?: () => void
  onError?: (error: unknown) => void
  timeout?: number
}

export function CodeBlockCopyButton({
  children,
  copiedLabel = "Code copied",
  copyErrorLabel = "Could not copy code",
  onClick,
  onCopy,
  onError,
  timeout = 2000,
  ...props
}: CodeBlockCopyButtonProps) {
  const code = useContext(CodeBlockContext)
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      clearTimeout(timer.current)
    }
  }, [])

  if (code === null) throw new Error("CodeBlockCopyButton requires a CodeBlock parent")
  const Icon = status === "copied" ? IconCheck : IconCopy
  return (
    <>
      <Button
        aria-label="Copy code"
        data-slot="code-block-copy-button"
        size="icon-xs"
        type="button"
        variant="ghost"
        {...props}
        onClick={async (event) => {
          onClick?.(event)
          if (event.defaultPrevented) return
          clearTimeout(timer.current)
          try {
            await navigator.clipboard.writeText(code)
            if (!mounted.current) return
            setStatus("copied")
            onCopy?.()
          } catch (error) {
            if (!mounted.current) return
            setStatus("error")
            onError?.(error)
          }
          timer.current = setTimeout(() => {
            if (mounted.current) setStatus("idle")
          }, timeout)
        }}
      >
        {children ?? <Icon aria-hidden />}
      </Button>
      <span className="sr-only" role="status">
        {status === "copied" && copiedLabel}
        {status === "error" && copyErrorLabel}
      </span>
    </>
  )
}
