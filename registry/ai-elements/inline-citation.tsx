"use client"

import { IconChevronLeft, IconChevronRight, IconExternalLink, IconLink } from "@tabler/icons-react"
import { type ComponentProps, useState } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/registry/ui/popover"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).

export interface InlineCitationSource {
  /** Stable identifier unique within the citation's source list. */
  id?: string
  title: string
  href: string
  description?: string
  quote?: string
}

export interface InlineCitationProps extends ComponentProps<"span"> {
  sources: readonly InlineCitationSource[]
  labels?: {
    title?: string
    previous?: string
    next?: string
    openSource?: string
  }
}

function parseSourceUrl(href: string) {
  try {
    const url = new URL(href)
    return url.protocol === "https:" || url.protocol === "http:" ? url : undefined
  } catch {
    return undefined
  }
}

function isSameSource(candidate: InlineCitationSource | undefined, selected: InlineCitationSource) {
  if (!candidate) return false
  if (candidate.id !== undefined || selected.id !== undefined) return candidate.id === selected.id

  return (
    candidate.href === selected.href &&
    candidate.title === selected.title &&
    candidate.description === selected.description &&
    candidate.quote === selected.quote
  )
}

function selectionAt(sources: readonly InlineCitationSource[], index: number) {
  const source = sources[index]
  if (!source) return undefined
  const uniqueLink =
    source.id === undefined &&
    !sources.some((other, i) => i !== index && other.href === source.href)
  return { index, source, uniqueLink }
}

/** Adds a source preview next to a passage of inline text. */
export function InlineCitation({
  sources,
  labels,
  className,
  children,
  ...props
}: InlineCitationProps) {
  const [activeSource, setActiveSource] = useState<ReturnType<typeof selectionAt>>()
  let activeIndex = activeSource?.index ?? 0
  if (activeSource) {
    const previous = activeSource.source
    if (!isSameSource(sources[activeIndex], previous)) {
      let match = sources.findIndex((candidate) => isSameSource(candidate, previous))
      if (match < 0 && activeSource.uniqueLink) {
        const index = sources.findIndex((candidate) => candidate.href === previous.href)
        if (selectionAt(sources, index)?.uniqueLink) match = index
      }
      activeIndex = match < 0 ? Math.min(activeIndex, sources.length - 1) : match
    }

    const next = selectionAt(sources, activeIndex)
    if (
      activeIndex !== activeSource.index ||
      next?.uniqueLink !== activeSource.uniqueLink ||
      !isSameSource(next?.source, previous)
    ) {
      setActiveSource(next)
    }
  }
  const source = sources[activeIndex]
  const title = labels?.title ?? "Sources"
  const openSource = labels?.openSource ?? "Open source"
  const firstSource = sources[0]
  const hostname = firstSource ? parseSourceUrl(firstSource.href)?.hostname : undefined
  const sourceUrl = source ? parseSourceUrl(source.href) : undefined

  function showSource(index: number) {
    setActiveSource(selectionAt(sources, index))
  }

  return (
    <span className={className} data-slot="inline-citation" {...props}>
      {children}
      {source && (
        <Popover
          onOpenChange={(open) => {
            if (open) showSource(0)
          }}
        >
          <PopoverTrigger
            className={cn("max-w-full align-middle", Boolean(children) && "ms-1")}
            data-slot="inline-citation-trigger"
            render={<Button size="xs" type="button" variant="secondary" />}
          >
            <IconLink aria-hidden />
            {hostname && <span className="sr-only">{title}: </span>}
            <span className="min-w-0 truncate">{hostname ?? title}</span>
            {sources.length > 1 && <span>+{sources.length - 1}</span>}
          </PopoverTrigger>

          <PopoverContent
            align="start"
            className="max-h-(--available-height) w-[min(20rem,calc(100vw-2rem))] max-w-(--available-width) overflow-y-auto"
            data-slot="inline-citation-content"
            sideOffset={6}
          >
            <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
              <PopoverTitle className="min-w-0 wrap-break-word">{title}</PopoverTitle>
              {sources.length > 1 && (
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    aria-label={labels?.previous ?? "Previous source"}
                    onClick={() => {
                      showSource((activeIndex - 1 + sources.length) % sources.length)
                    }}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <IconChevronLeft aria-hidden className="rtl:rotate-180" />
                  </Button>
                  <output className="text-body-sm text-muted-foreground tabular-nums">
                    {activeIndex + 1} / {sources.length}
                    <span className="sr-only"> {source.title}</span>
                  </output>
                  <Button
                    aria-label={labels?.next ?? "Next source"}
                    onClick={() => {
                      showSource((activeIndex + 1) % sources.length)
                    }}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <IconChevronRight aria-hidden className="rtl:rotate-180" />
                  </Button>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-1 wrap-break-word">
              <p className="text-body-md-strong">{source.title}</p>
              {source.description && (
                <p className="text-body-md/relaxed text-muted-foreground">{source.description}</p>
              )}
            </div>
            {source.quote && (
              <blockquote className="border-s-2 border-border ps-2 text-body-md/relaxed text-muted-foreground">
                {source.quote}
              </blockquote>
            )}
            {sourceUrl && (
              <a
                aria-label={`${openSource}: ${source.title}`}
                className="inline-flex w-fit max-w-full items-center gap-1 text-body-sm-medium text-primary underline underline-offset-4 outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20"
                href={sourceUrl.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="wrap-break-word">{openSource}</span>
                <IconExternalLink aria-hidden className="size-3.5 shrink-0" />
              </a>
            )}
          </PopoverContent>
        </Popover>
      )}
    </span>
  )
}
