"use client"

import { IconCheck, IconCircle, IconClock, IconTool, IconX } from "@tabler/icons-react"
import { type ComponentProps, isValidElement, type ReactNode } from "react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import {
  Collapsible,
  type CollapsibleContent,
  type CollapsibleTrigger,
} from "@/registry/ui/collapsible"
import {
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"

import { CodeBlock } from "./code-block"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
const states = {
  "approval-requested": {
    label: "Awaiting approval",
    icon: IconClock,
    variant: "warning",
    traceStatus: "pending" as const,
  },
  "approval-responded": {
    label: "Responded",
    icon: IconCheck,
    variant: "secondary",
    traceStatus: undefined,
  },
  "input-available": {
    label: "Running",
    icon: IconClock,
    variant: "secondary",
    traceStatus: "running" as const,
  },
  "input-streaming": {
    label: "Pending",
    icon: IconCircle,
    variant: "secondary",
    traceStatus: "running" as const,
  },
  "output-available": {
    label: "Completed",
    icon: IconCheck,
    variant: "success",
    traceStatus: undefined,
  },
  "output-denied": {
    label: "Denied",
    icon: IconX,
    variant: "warning",
    traceStatus: "error" as const,
  },
  "output-error": {
    label: "Error",
    icon: IconX,
    variant: "destructive",
    traceStatus: "error" as const,
  },
} as const

export type ToolState = keyof typeof states
export type ToolPart = {
  state: ToolState
  input?: unknown
  output?: unknown
  errorText?: string
} & ({ type: `tool-${string}` } | { type: "dynamic-tool"; toolName: string })

export type ToolProps = ComponentProps<typeof Collapsible>

export function Tool({ className, ...props }: ToolProps) {
  return (
    <Collapsible
      className={(state) =>
        cn(
          "flex w-full flex-col min-w-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="tool"
      {...props}
    />
  )
}

export type ToolHeaderProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "type"> & {
  type: ToolPart["type"]
  state: ToolState
  toolName?: string
  statusLabel?: string
}

export function getStatusBadge(state: ToolState, label?: string) {
  const { icon: Icon, label: defaultLabel, variant } = states[state]
  return (
    <Badge data-state={state} role="status" variant={variant}>
      <Icon aria-hidden />
      {label ?? defaultLabel}
    </Badge>
  )
}

export function ToolHeader({
  className,
  children,
  title,
  type,
  state,
  toolName,
  statusLabel,
  ...props
}: ToolHeaderProps) {
  const name = type === "dynamic-tool" ? toolName : type.slice("tool-".length)
  const meta = states[state]
  return (
    <TraceCollapsibleTrigger
      className={(triggerState) =>
        cn(
          "group/tool-header",
          typeof className === "function" ? className(triggerState) : className,
        )
      }
      data-slot="tool-header"
      data-state={state}
      {...props}
    >
      {children ?? (
        <TraceLine status={meta.traceStatus}>
          <TraceIcon>
            <IconTool />
          </TraceIcon>
          <TraceTitle>{title ?? name ?? "Tool"}</TraceTitle>
          <TraceDescription>{statusLabel ?? meta.label}</TraceDescription>
        </TraceLine>
      )}
    </TraceCollapsibleTrigger>
  )
}

export type ToolContentProps = ComponentProps<typeof CollapsibleContent>

export function ToolContent({ className, children, ...props }: ToolContentProps) {
  return (
    <TraceCollapsibleContent
      className={typeof className === "string" ? className : undefined}
      data-slot="tool-content"
      {...props}
    >
      <div className="flex flex-col gap-3 text-body-md">{children}</div>
    </TraceCollapsibleContent>
  )
}

function formatToolValue(value: unknown, fallback = "[Value could not be serialized]") {
  try {
    return (
      JSON.stringify(
        value,
        (_key, entry) => (typeof entry === "bigint" ? entry.toString() : entry),
        2,
      ) ?? String(value)
    )
  } catch {
    return fallback
  }
}

export type ToolInputProps = ComponentProps<"div"> & {
  input: unknown
  label?: string
  unserializableLabel?: string
}

export function ToolInput({
  className,
  input,
  label = "Parameters",
  unserializableLabel,
  ...props
}: ToolInputProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)} data-slot="tool-input" {...props}>
      <p className="text-body-sm text-muted-foreground">{label}</p>
      <CodeBlock code={formatToolValue(input, unserializableLabel)} language="json" />
    </div>
  )
}

export type ToolOutputProps = ComponentProps<"div"> & {
  output?: unknown
  errorText?: string | null
  label?: string
  unserializableLabel?: string
  renderOutput?: (output: unknown) => ReactNode
}

export function ToolOutput({
  className,
  output,
  errorText,
  label,
  unserializableLabel,
  renderOutput,
  ...props
}: ToolOutputProps) {
  if (output === undefined && !errorText) return null

  let content: ReactNode
  if (output !== undefined) {
    if (renderOutput) content = renderOutput(output)
    else if (isValidElement(output)) content = output
    else if (typeof output === "string") content = <CodeBlock code={output} language="text" />
    else content = <CodeBlock code={formatToolValue(output, unserializableLabel)} language="json" />
  }

  return (
    <div
      className={cn("flex min-w-0 flex-col gap-1.5", className)}
      data-slot="tool-output"
      {...props}
    >
      <p className={cn("text-body-sm text-muted-foreground", errorText && "text-destructive")}>
        {label ?? (errorText ? "Error" : "Result")}
      </p>
      {errorText && (
        <p className="rounded-md bg-destructive/10 p-2 wrap-break-word text-destructive">
          {errorText}
        </p>
      )}
      {content}
    </div>
  )
}
