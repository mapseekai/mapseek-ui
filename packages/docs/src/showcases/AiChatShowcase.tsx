import {
  Chat,
  ChatContent,
  ChatMessage,
  ChatMessageItem,
  ChatScrollButton,
  ChatThread,
  ChatViewport,
} from "@/registry/ai-elements/chat"
import { Bubble, BubbleContent } from "@/registry/ui/bubble"
import type { LocalizedDemoProps } from "./types"

export function AiChatOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const messages =
    locale === "zh-CN"
      ? [
          {
            id: "1",
            role: "user" as const,
            text: "在设置页面中添加一个深色模式切换按钮。",
          },
          {
            id: "2",
            role: "assistant" as const,
            text: "app/layout.tsx 已经配置了 next-themes，因此切换按钮只需调用 setTheme。已在 components/mode-toggle.tsx 中新增 Light 和 Dark 选项。",
          },
          {
            id: "3",
            role: "user" as const,
            text: "默认改为跟随系统设置。",
          },
          {
            id: "4",
            role: "assistant" as const,
            text: '已将 app/layout.tsx 中的 ThemeProvider 更新为 defaultTheme="system" 并开启 enableSystem。',
          },
          {
            id: "5",
            role: "user" as const,
            text: "发布前先跑一次构建。",
          },
          {
            id: "6",
            role: "assistant" as const,
            text: "构建已通过：4.2s 完成编译，0 个 lint 或类型错误，已生成全部 12 个静态页面。",
          },
        ]
      : [
          {
            id: "1",
            role: "user" as const,
            text: "Add a dark mode toggle to the settings page.",
          },
          {
            id: "2",
            role: "assistant" as const,
            text: "next-themes is already set up in app/layout.tsx, so the toggle only has to call setTheme. Added components/mode-toggle.tsx with Light and Dark options.",
          },
          {
            id: "3",
            role: "user" as const,
            text: "Make it follow the system setting by default.",
          },
          {
            id: "4",
            role: "assistant" as const,
            text: 'Updated ThemeProvider in app/layout.tsx to defaultTheme="system" with enableSystem.',
          },
          {
            id: "5",
            role: "user" as const,
            text: "Run the build before I ship it.",
          },
          {
            id: "6",
            role: "assistant" as const,
            text: "The build passes: compiled in 4.2s, no lint or type errors, generated all 12 static pages.",
          },
        ]

  return (
    <div className="mx-auto h-80 w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-card">
      <Chat>
        <ChatThread>
          <ChatViewport>
            <ChatContent>
              {messages.map((message) => (
                <ChatMessageItem key={message.id}>
                  <ChatMessage from={message.role}>
                    <Bubble variant={message.role === "user" ? "default" : "ghost"}>
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                  </ChatMessage>
                </ChatMessageItem>
              ))}
            </ChatContent>
          </ChatViewport>
          <ChatScrollButton />
        </ChatThread>
      </Chat>
    </div>
  )
}
