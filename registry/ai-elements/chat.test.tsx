import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { Chat, ChatContent, ChatMessage, ChatMessageItem, ChatThread, ChatViewport } from "./chat"

it("renders a scrollable chat thread with user and assistant alignment", () => {
  const html = renderToStaticMarkup(
    <Chat>
      <ChatThread>
        <ChatViewport>
          <ChatContent>
            <ChatMessageItem>
              <ChatMessage from="user">Add a dark mode toggle.</ChatMessage>
            </ChatMessageItem>
            <ChatMessageItem>
              <ChatMessage from="assistant">next-themes is already configured.</ChatMessage>
            </ChatMessageItem>
          </ChatContent>
        </ChatViewport>
      </ChatThread>
    </Chat>,
  )

  expect(html).toContain('data-slot="chat-thread"')
  expect(html).toContain('data-from="user"')
  expect(html).toContain('data-align="end"')
  expect(html).toContain('data-from="assistant"')
  expect(html).toContain('data-align="start"')
})
