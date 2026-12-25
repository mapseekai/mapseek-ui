"use client"

import { IconBook2, IconExternalLink } from "@tabler/icons-react"
import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import {
  Collapsible,
  type CollapsibleContent,
  type CollapsibleTrigger,
} from "@/registry/ui/collapsible"
import {
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
export type SourcesProps = ComponentProps<typeof Collapsible>

export function Sources({ className, ...props }: SourcesProps) {
  return (
    <Collapsible
      className={(state) =>
        cn(
          "flex w-full flex-col min-w-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="sources"
      {...props}
    />
  )
}

export type SourcesTriggerProps = ComponentProps<typeof CollapsibleTrigger> & { count: number }

export function SourcesTrigger({ className, children, count, ...props }: SourcesTriggerProps) {
  return (
    <TraceCollapsibleTrigger
      className={(state) =>
        cn("group/sources-trigger", typeof className === "function" ? className(state) : className)
      }
      data-slot="sources-trigger"
      {...props}
    >
      {children ?? (
        <TraceLine>
          <TraceIcon>
            <IconBook2 />
          </TraceIcon>
          <TraceTitle>
            {count} {count === 1 ? "source" : "sources"}
          </TraceTitle>
        </TraceLine>
      )}
    </TraceCollapsibleTrigger>
  )
}

export type SourcesContentProps = ComponentProps<typeof CollapsibleContent>

export function SourcesContent({ children, ...props }: SourcesContentProps) {
  return (
    <TraceCollapsibleContent data-slot="sources-content" {...props}>
      <div className="flex flex-col items-start gap-1">{children}</div>
    </TraceCollapsibleContent>
  )
}

export type SourceProps = ComponentProps<"a">

function isWebLink(href: string) {
  try {
    const { protocol } = new URL(href, "https://example.invalid")
    return protocol === "https:" || protocol === "http:"
  } catch {
    return false
  }
}

export function Source({
  className,
  href,
  title,
  target = "_blank",
  rel,
  children,
  ...props
}: SourceProps) {
  const link = href && isWebLink(href) ? href : undefined
  return (
    <a
      aria-disabled={!link || undefined}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-sm px-1 py-0.5 text-body-sm text-foreground",
        "underline-offset-4 hover:underline outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 aria-disabled:text-muted-foreground",
        className,
      )}
      data-slot="source"
      {...props}
      href={link}
      rel={target === "_blank" ? [rel, "noopener", "noreferrer"].filter(Boolean).join(" ") : rel}
      target={target}
      title={title}
    >
      {children ?? (
        <>
          <IconExternalLink aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="min-w-0 wrap-break-word">{title ?? link ?? "Source"}</span>
        </>
      )}
    </a>
  )
}
