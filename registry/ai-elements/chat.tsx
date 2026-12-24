"use client"

import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import { Message, MessageContent } from "@/registry/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/ui/message-scroller"

// Adapted by Mapseek from shadcn/ui AI Elements (MIT).

export type ChatProps = ComponentProps<typeof MessageScrollerProvider>

export function Chat({ children, ...props }: ChatProps) {
  return <MessageScrollerProvider {...props}>{children}</MessageScrollerProvider>
}

export type ChatThreadProps = ComponentProps<typeof MessageScroller>

export function ChatThread({ className, children, ...props }: ChatThreadProps) {
  return (
    <MessageScroller
      data-slot="chat-thread"
      className={cn("flex size-full min-h-0 flex-col", className)}
      {...props}
    >
      {children}
    </MessageScroller>
  )
}

export type ChatViewportProps = ComponentProps<typeof MessageScrollerViewport>

export function ChatViewport({ className, ...props }: ChatViewportProps) {
  return (
    <MessageScrollerViewport
      data-slot="chat-viewport"
      className={cn("min-h-0 flex-1", className)}
      {...props}
    />
  )
}

export type ChatContentProps = ComponentProps<typeof MessageScrollerContent>

export function ChatContent({ className, children, ...props }: ChatContentProps) {
  return (
    <MessageScrollerContent
      data-slot="chat-content"
      className={cn("mx-auto w-full max-w-3xl", className)}
      {...props}
    >
      <div className="flex flex-col gap-4 p-4">{children}</div>
    </MessageScrollerContent>
  )
}

export type ChatMessageItemProps = ComponentProps<typeof MessageScrollerItem>

export function ChatMessageItem({ className, ...props }: ChatMessageItemProps) {
  return (
    <MessageScrollerItem
      data-slot="chat-message-item"
      className={cn("w-full", className)}
      {...props}
    />
  )
}

export type ChatMessageProps = ComponentProps<typeof Message> & {
  from?: "user" | "assistant" | "system"
}

export function ChatMessage({
  from = "assistant",
  align,
  className,
  children,
  ...props
}: ChatMessageProps) {
  const resolvedAlign = align ?? (from === "user" ? "end" : "start")
  return (
    <Message
      data-slot="chat-message"
      data-from={from}
      align={resolvedAlign}
      className={cn("w-full", className)}
      {...props}
    >
      <MessageContent>{children}</MessageContent>
    </Message>
  )
}

export type ChatScrollButtonProps = ComponentProps<typeof MessageScrollerButton>

export function ChatScrollButton({ className, ...props }: ChatScrollButtonProps) {
  return (
    <MessageScrollerButton
      data-slot="chat-scroll-button"
      className={cn("absolute bottom-3 left-1/2 -translate-x-1/2", className)}
      {...props}
    />
  )
}
