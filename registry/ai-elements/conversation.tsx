"use client"

import { IconArrowDown } from "@tabler/icons-react"
import type { ComponentProps, ReactNode } from "react"
import { StickToBottom, useStickToBottomContext } from "use-stick-to-bottom"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type ConversationProps = ComponentProps<typeof StickToBottom>

export function Conversation({ className, ...props }: ConversationProps) {
  return (
    <StickToBottom
      aria-label="Conversation"
      aria-relevant="additions"
      className={cn("relative min-h-0 flex-1 overflow-hidden", className)}
      data-slot="conversation"
      initial="instant"
      resize="instant"
      role="log"
      {...props}
    />
  )
}

export type ConversationContentProps = ComponentProps<typeof StickToBottom.Content>

export function ConversationContent({ className, ...props }: ConversationContentProps) {
  return (
    <StickToBottom.Content
      className={cn("flex min-w-0 flex-col gap-4 p-4", className)}
      data-slot="conversation-content"
      {...props}
    />
  )
}

export type ConversationEmptyStateProps = ComponentProps<"div"> & {
  title?: string
  description?: string
  icon?: ReactNode
}

export function ConversationEmptyState({
  className,
  icon,
  title = "No messages yet",
  description,
  children,
  ...props
}: ConversationEmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-32 flex-col items-center justify-center gap-2 p-4 text-center",
        className,
      )}
      data-slot="conversation-empty-state"
      {...props}
    >
      {children ?? (
        <>
          {icon && <span className="text-muted-foreground">{icon}</span>}
          <p className="text-body-md-medium">{title}</p>
          {description && <p className="text-body-md text-muted-foreground">{description}</p>}
        </>
      )}
    </div>
  )
}

export type ConversationScrollButtonProps = ComponentProps<typeof Button>

export function ConversationScrollButton({
  className,
  children,
  onClick,
  ...props
}: ConversationScrollButtonProps) {
  const { isAtBottom, scrollToBottom } = useStickToBottomContext()

  if (isAtBottom) return null

  return (
    <Button
      aria-label="Scroll to latest message"
      className={(state) =>
        cn(
          "absolute end-4 bottom-4",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="conversation-scroll-button"
      size="icon"
      type="button"
      variant="outline"
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) void scrollToBottom("instant")
      }}
    >
      {children ?? <IconArrowDown aria-hidden />}
    </Button>
  )
}
