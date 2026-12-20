"use client"

import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type SuggestionsProps = ComponentProps<"fieldset">

/** Keeps prompt suggestions in a row that can scroll horizontally. */
export function Suggestions({ className, children, ...props }: SuggestionsProps) {
  return (
    <fieldset className={cn("min-w-0 max-w-full", className)} data-slot="suggestions" {...props}>
      <div className="overflow-x-auto">
        <div className="flex w-max items-center gap-2 p-1">{children}</div>
      </div>
    </fieldset>
  )
}

export interface SuggestionProps
  extends Omit<ComponentProps<typeof Button>, "nativeButton" | "onClick" | "render" | "type"> {
  suggestion: string
  onClick?: (suggestion: string) => void
}

/** Sends the suggestion text to the caller when activated. */
export function Suggestion({
  suggestion,
  onClick,
  children,
  variant = "outline",
  size = "sm",
  ...props
}: SuggestionProps) {
  return (
    <Button
      {...props}
      data-slot="suggestion"
      onClick={() => {
        onClick?.(suggestion)
      }}
      size={size}
      type="button"
      variant={variant}
    >
      {children ?? suggestion}
    </Button>
  )
}
