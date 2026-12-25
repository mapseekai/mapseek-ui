"use client"

import { useSyncExternalStore } from "react"
import { cn } from "@/registry/lib/utils"
import type { MessageResponseProps } from "./markdown"

export type { MessageResponseProps }

type Markdown = typeof import("./markdown")

type ParserState = "idle" | "loading" | "failed" | "retrying" | Markdown
let parser: ParserState = "idle"
const listeners = new Set<() => void>()

function publish(next: ParserState) {
  parser = next
  for (const listener of listeners) listener()
}

function loadParser() {
  if (parser !== "idle" && parser !== "failed") return
  publish(parser === "idle" ? "loading" : "retrying")
  void import("./markdown").then(publish, () => publish(listeners.size ? "failed" : "idle"))
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (parser === "idle") loadParser()
  return () => {
    listeners.delete(listener)
    if (!listeners.size && parser === "failed") parser = "idle"
  }
}

export type LazyMessageResponseProps = MessageResponseProps & {
  retryLabel?: string
}

export function LazyMessageResponse({
  retryLabel = "Retry Markdown",
  ...props
}: LazyMessageResponseProps) {
  const response = useSyncExternalStore<ParserState>(
    subscribe,
    () => parser,
    () => "idle",
  )
  if (typeof response !== "string") return <response.MessageResponse {...props} />

  return (
    <>
      <div
        data-slot="message-response"
        data-fallback="text"
        aria-busy={response !== "failed"}
        className={cn(
          "min-w-0 text-body-md leading-relaxed whitespace-pre-wrap wrap-anywhere text-foreground",
          props.className,
        )}
      >
        {props.children}
      </div>
      {(response === "failed" || response === "retrying") && (
        <button
          type="button"
          data-slot="markdown-retry"
          className="rounded-sm text-body-sm text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50"
          disabled={response === "retrying"}
          onClick={loadParser}
        >
          {retryLabel}
        </button>
      )}
    </>
  )
}
