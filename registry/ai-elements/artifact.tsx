"use client"

import { IconX } from "@tabler/icons-react"
import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import { IconButton } from "@/registry/ui/icon-button"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).

/** Displays a generated document, data view, or other caller-rendered result. */
export function Artifact({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground",
        className,
      )}
      data-slot="artifact"
      {...props}
    />
  )
}

export function ArtifactHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-border p-3",
        className,
      )}
      data-slot="artifact-header"
      {...props}
    />
  )
}

export function ArtifactTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("wrap-break-word text-headline-md", className)}
      data-slot="artifact-title"
      {...props}
    />
  )
}

export function ArtifactDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("wrap-break-word text-body-sm text-muted-foreground", className)}
      data-slot="artifact-description"
      {...props}
    />
  )
}

export function ArtifactActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("ms-auto flex max-w-full flex-wrap items-center gap-1", className)}
      data-slot="artifact-actions"
      {...props}
    />
  )
}

export type ArtifactActionProps = ComponentProps<typeof IconButton>

export function ArtifactAction({ size = "sm", ...props }: ArtifactActionProps) {
  return <IconButton data-slot="artifact-action" size={size} {...props} />
}

export type ArtifactCloseProps = Omit<ArtifactActionProps, "label"> & { label?: string }

/** Renders a close button. The caller controls what closes on activation. */
export function ArtifactClose({
  children,
  label = "Close artifact",
  ...props
}: ArtifactCloseProps) {
  return (
    <ArtifactAction data-slot="artifact-close" label={label} {...props}>
      {children ?? <IconX aria-hidden />}
    </ArtifactAction>
  )
}

export function ArtifactContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("min-h-0 min-w-0 flex-1 overflow-auto p-3", className)}
      data-slot="artifact-content"
      {...props}
    />
  )
}
