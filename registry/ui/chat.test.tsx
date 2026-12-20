import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentTitle,
  AttachmentTrigger,
} from "./attachment"
import { Bubble, BubbleContent, BubbleReactions } from "./bubble"
import { Marker, MarkerContent } from "./marker"
import { Message, MessageContent, MessageGroup } from "./message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller"

describe("chat primitives", () => {
  it("keeps logical alignment and renders links without nested interactive elements", () => {
    const html = renderToStaticMarkup(
      <MessageGroup dir="rtl">
        <Marker variant="separator">
          <MarkerContent>Today</MarkerContent>
        </Marker>
        <Message align="end">
          <MessageContent>
            <Bubble align="end" variant="tinted">
              <BubbleContent render={<a href="/map" />}>Open</BubbleContent>
              <BubbleReactions align="start">1</BubbleReactions>
            </Bubble>
          </MessageContent>
        </Message>
      </MessageGroup>,
    )
    expect(html).toContain('data-variant="separator"')
    expect(html).toContain('data-align="end"')
    expect(html).toMatch(/<a [^>]*data-slot="bubble-content"[^>]*>Open<\/a>/)
    expect(html).toContain("start-3")
  })

  it("exposes file state and keeps preview and remove actions separate", () => {
    const html = renderToStaticMarkup(
      <Attachment state="error">
        <AttachmentContent>
          <AttachmentTitle>map.tif</AttachmentTitle>
        </AttachmentContent>
        <AttachmentTrigger aria-label="Preview" />
        <AttachmentActions>
          <AttachmentAction aria-label="Remove" />
        </AttachmentActions>
      </Attachment>,
    )
    expect(html).toContain('data-state="error"')
    expect(html).toMatch(
      /<button [^>]*type="button"[^>]*><\/button>.*<button [^>]*aria-label="Remove"/,
    )
  })

  it("passes state-dependent attachment action classes to the button", () => {
    const html = renderToStaticMarkup(
      <AttachmentAction
        aria-label="Remove"
        className={({ disabled }) => (disabled ? "attachment-action-disabled" : undefined)}
        disabled
      />,
    )
    expect(html).toContain("attachment-action-disabled")
  })

  it("makes composed preview buttons safe in forms and preserves links", () => {
    const html = renderToStaticMarkup(
      <form>
        <AttachmentTrigger
          render={
            // biome-ignore lint/a11y/useButtonType: The trigger provides the default for a composed button.
            <button />
          }
        >
          Preview
        </AttachmentTrigger>
        <AttachmentTrigger render={(props) => <button {...props} />}>
          Preview from callback
        </AttachmentTrigger>
        <AttachmentTrigger render={<button type="submit" />}>Submit</AttachmentTrigger>
        <AttachmentTrigger render={<a href="/map" />}>Open</AttachmentTrigger>
      </form>,
    )

    expect(html).toMatch(/<button [^>]*type="button"[^>]*>Preview<\/button>/)
    expect(html).toMatch(/<button [^>]*type="button"[^>]*>Preview from callback<\/button>/)
    expect(html).toMatch(/<button [^>]*type="submit"[^>]*>Submit<\/button>/)
    const openLink = html.match(/<a [^>]*>Open<\/a>/)?.[0]
    expect(openLink).toContain('href="/map"')
    expect(openLink).not.toContain("type=")
  })

  it("renders a localized navigation button with a stable message identifier", () => {
    const html = renderToStaticMarkup(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              <MessageScrollerItem messageId="answer-1" scrollAnchor>
                Result
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="start" scrollLabel="First message" />
        </MessageScroller>
      </MessageScrollerProvider>,
    )
    expect(html).toContain("Result")
    expect(html).toContain('data-message-id="answer-1"')
    expect(html).toContain('data-scroll-anchor="true"')
    expect(html).toContain('data-direction="start"')
    expect(html).toContain("First message")
  })
})
