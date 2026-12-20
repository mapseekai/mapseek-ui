"use client"

import { IconCheck, IconClock, IconX } from "@tabler/icons-react"
import { type ComponentProps, type ReactNode, useId, useRef, useState } from "react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type ConfirmationDecision = "approve" | "deny"

export type ConfirmationState =
  | { status: "requested"; error?: ReactNode }
  | { status: "pending" }
  | { status: "approved" | "denied"; reason?: ReactNode }

export interface ConfirmationLabels {
  approve: string
  deny: string
  requested: string
  pending: string
  approved: string
  denied: string
  error: string
}

export interface ConfirmationProps extends Omit<ComponentProps<"section">, "children" | "title"> {
  title: ReactNode
  description?: ReactNode
  state: ConfirmationState
  onDecision: (decision: ConfirmationDecision) => void | Promise<void>
  disabled?: boolean
  labels?: Partial<ConfirmationLabels>
}

const DEFAULT_LABELS: ConfirmationLabels = {
  approve: "Approve",
  deny: "Deny",
  requested: "Awaiting approval",
  pending: "Submitting decision…",
  approved: "Approved",
  denied: "Denied",
  error: "Could not submit the decision. Try again.",
}

const STATUS_STYLES = {
  requested: { variant: "warning", Icon: IconClock },
  pending: { variant: "secondary", Icon: IconClock },
  approved: { variant: "success", Icon: IconCheck },
  denied: { variant: "secondary", Icon: IconX },
} as const

/** Presents an approval request and passes decisions to the caller. */
export function Confirmation({
  className,
  title,
  description,
  state,
  onDecision,
  disabled = false,
  labels,
  ...props
}: ConfirmationProps) {
  const titleId = useId()
  const isSubmitting = useRef(false)
  const [submission, setSubmission] = useState<"idle" | "pending" | "failed">("idle")
  const requested = state.status === "requested"
  const status = requested && submission === "pending" ? "pending" : state.status
  const { variant, Icon } = STATUS_STYLES[status]
  const error =
    requested && submission !== "pending"
      ? (state.error ?? (submission === "failed" ? label("error") : undefined))
      : undefined

  function label(key: keyof ConfirmationLabels) {
    return labels?.[key] ?? DEFAULT_LABELS[key]
  }

  async function submitDecision(decision: ConfirmationDecision) {
    if (!requested || isSubmitting.current || disabled) {
      return
    }

    isSubmitting.current = true
    setSubmission("pending")
    try {
      await onDecision(decision)
      setSubmission("idle")
    } catch {
      setSubmission("failed")
    } finally {
      isSubmitting.current = false
    }
  }

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "grid min-w-0 gap-3 rounded-lg border border-border bg-card p-3 text-card-foreground",
        className,
      )}
      data-slot="confirmation"
      data-status={status}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 wrap-break-word text-body-md-medium" id={titleId}>
          {title}
        </div>
        <div className="shrink-0" role="status">
          <Badge variant={variant}>
            <Icon aria-hidden />
            {label(status)}
          </Badge>
        </div>
      </div>
      {description && (
        <div className="wrap-break-word text-body-sm text-muted-foreground">{description}</div>
      )}
      {(state.status === "approved" || state.status === "denied") && state.reason && (
        <div className="wrap-break-word text-body-sm text-muted-foreground">{state.reason}</div>
      )}
      {error && (
        <div className="wrap-break-word text-body-sm text-destructive" role="alert">
          {error}
        </div>
      )}
      {requested && (
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            disabled={disabled || submission === "pending"}
            size="sm"
            type="button"
            variant="outline"
            onClick={() => {
              void submitDecision("deny")
            }}
          >
            {label("deny")}
          </Button>
          <Button
            disabled={disabled || submission === "pending"}
            size="sm"
            type="button"
            onClick={() => {
              void submitDecision("approve")
            }}
          >
            {label("approve")}
          </Button>
        </div>
      )}
    </section>
  )
}
