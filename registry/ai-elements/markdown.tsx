"use client"

import { cjk } from "@streamdown/cjk"
import { useMemo } from "react"
import { Streamdown, type StreamdownProps } from "streamdown"
import { cn } from "@/registry/lib/utils"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type MessageResponseProps = Omit<StreamdownProps, "children"> & { children: string }

export function MessageResponse({ className, plugins, ...props }: MessageResponseProps) {
  const mergedPlugins = useMemo(() => ({ cjk, ...plugins }), [plugins])
  return (
    <div
      data-slot="message-response"
      className={cn(
        "min-w-0 text-body-md leading-relaxed wrap-break-word text-foreground [&_pre]:overflow-x-auto [&_table]:text-body-md",
        className,
      )}
    >
      <Streamdown plugins={mergedPlugins} {...props} />
    </div>
  )
}
