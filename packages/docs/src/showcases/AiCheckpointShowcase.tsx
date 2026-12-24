import { Fragment, useState } from "react"
import { Checkpoint, CheckpointIcon, CheckpointTrigger } from "@/registry/ai-elements/checkpoint"
import { Conversation, ConversationContent } from "@/registry/ai-elements/conversation"
import { Message, MessageContent } from "@/registry/ai-elements/message"
import { Button } from "@/registry/ui/button"
import type { LocalizedDemoProps } from "./types"

interface DemoMessage {
  id: string
  role: "user" | "assistant"
  content: string
}

export function AiCheckpointOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const initialMessages: DemoMessage[] =
    locale === "zh-CN"
      ? [
          { id: "m1", role: "user", content: "什么是 React？" },
          {
            id: "m2",
            role: "assistant",
            content:
              "React 是一个用于构建用户界面的 JavaScript 库，由 Facebook 开发，目前由 Meta 和社区共同维护。",
          },
          { id: "m3", role: "user", content: "组件状态是如何工作的？" },
        ]
      : [
          { id: "m1", role: "user", content: "What is React?" },
          {
            id: "m2",
            role: "assistant",
            content:
              "React is a JavaScript library for building user interfaces. It was developed by Facebook and is now maintained by Meta and a community of developers.",
          },
          { id: "m3", role: "user", content: "How does component state work?" },
        ]

  const copy =
    locale === "zh-CN"
      ? {
          restore: "恢复检查点",
          tooltip: "将工作区和对话恢复到此节点",
          reset: "重置对话",
        }
      : {
          restore: "Restore checkpoint",
          tooltip: "Restores workspace and chat to this point",
          reset: "Reset conversation",
        }

  const [messages, setMessages] = useState<DemoMessage[]>(initialMessages)
  const checkpointIndex = 1

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <Conversation className="max-h-72">
        <ConversationContent>
          {messages.map((message, index) => (
            <Fragment key={message.id}>
              <Message from={message.role}>
                <MessageContent>{message.content}</MessageContent>
              </Message>
              {index === checkpointIndex && (
                <Checkpoint>
                  <CheckpointIcon />
                  <CheckpointTrigger
                    onClick={() => setMessages(initialMessages.slice(0, index + 1))}
                    tooltip={copy.tooltip}
                  >
                    {copy.restore}
                  </CheckpointTrigger>
                </Checkpoint>
              )}
            </Fragment>
          ))}
        </ConversationContent>
      </Conversation>
      {messages.length < initialMessages.length && (
        <Button
          className="self-start"
          onClick={() => setMessages(initialMessages)}
          size="sm"
          variant="outline"
        >
          {copy.reset}
        </Button>
      )}
    </div>
  )
}
