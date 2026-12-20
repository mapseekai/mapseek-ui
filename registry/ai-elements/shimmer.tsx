"use client"

import type { ComponentPropsWithoutRef, CSSProperties } from "react"

import { cn } from "@/registry/lib/utils"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type ShimmerProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  as?: "span" | "div" | "p"
  children: string
  duration?: number
}

export function Shimmer({
  as: Component = "span",
  children,
  className,
  duration = 2,
  style,
  ...props
}: ShimmerProps) {
  return (
    <Component
      className={cn(
        "inline-block text-muted-foreground",
        "motion-safe:bg-[linear-gradient(100deg,var(--muted-foreground)_35%,var(--foreground)_50%,var(--muted-foreground)_65%)] motion-safe:bg-size-[250%_100%] motion-safe:bg-clip-text motion-safe:text-transparent",
        "motion-safe:animate-[mapseek-ai-shimmer_var(--ai-shimmer-duration)_linear_infinite] forced-colors:bg-none forced-colors:text-[CanvasText]",
        className,
      )}
      data-slot="shimmer"
      style={{ "--ai-shimmer-duration": `${Math.max(0.1, duration)}s`, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </Component>
  )
}
