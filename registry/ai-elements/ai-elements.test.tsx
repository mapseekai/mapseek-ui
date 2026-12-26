import type { ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

import {
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from "./attachments"
import { CodeBlock } from "./code-block"
import {
  Message,
  MessageBranch,
  MessageBranchContent,
  MessageBranchNext,
  MessageBranchPage,
  MessageBranchPrevious,
  MessageBranchSelector,
  MessageContent,
} from "./message"
import {
  PromptInput,
  PromptInputProvider,
  PromptInputSubmit,
  PromptInputTextarea,
} from "./prompt-input"
import { Reasoning, ReasoningTrigger } from "./reasoning"
import { Source, Sources, SourcesTrigger } from "./sources"
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "./tool"

describe("AI Elements", () => {
  it("renders source URLs with safe navigation and tolerates an unsafe URL", () => {
    const source = renderToStaticMarkup(<Source href="https://example.com/map" title="Map notes" />)
    const unsafe = renderToStaticMarkup(
      <Source href="data:text/plain,untrusted" title="Untrusted" />,
    )

    expect(source).toContain('href="https://example.com/map"')
    expect(source).toContain('rel="noopener noreferrer"')
    expect(unsafe).toContain('aria-disabled="true"')
    expect(unsafe).not.toContain("href=")
  })

  it("renders only the controlled message branch and keeps empty wrappers for inactive branches", () => {
    const FirstResponse = vi.fn(() => <span>First response</span>)
    const html = renderToStaticMarkup(
      <MessageBranch branch={1}>
        <MessageBranchContent>
          <FirstResponse />
          <span>Second response</span>
        </MessageBranchContent>
      </MessageBranch>,
    )

    expect(FirstResponse).not.toHaveBeenCalled()
    expect(html).toContain('<div hidden=""></div>')
    expect(html).toContain("<div><span>Second response</span></div>")
  })

  it("renders accurate branch navigation on the server, ignoring conditional children", () => {
    const html = renderToStaticMarkup(
      <MessageBranch branch={1}>
        <MessageBranchSelector>
          <MessageBranchPrevious />
          <MessageBranchPage />
          <MessageBranchNext />
        </MessageBranchSelector>
        <MessageBranchContent>
          <p>First</p>
          {false}
          <p>Second</p>
        </MessageBranchContent>
      </MessageBranch>,
    )
    expect(html).toContain("2 of 2")
    expect(html).toContain("Second")
    expect(html).not.toContain("First")
    expect(html).not.toContain('disabled=""')
  })

  it("renders every message branch on the server when forceMount is set", () => {
    const html = renderToStaticMarkup(
      <MessageBranch defaultBranch={1}>
        <MessageBranchContent forceMount>
          <span>First response</span>
          <span>Second response</span>
        </MessageBranchContent>
      </MessageBranch>,
    )

    expect(html).toContain('<div hidden=""><span>First response</span></div>')
    expect(html).toContain("<div><span>Second response</span></div>")
  })

  it("keeps generate and stop controls distinct", () => {
    const ready = renderToStaticMarkup(
      <PromptInputProvider initialInput="Show locations">
        <PromptInput onSubmit={vi.fn()}>
          <PromptInputTextarea />
          <PromptInputSubmit />
        </PromptInput>
      </PromptInputProvider>,
    )
    const streaming = renderToStaticMarkup(
      <PromptInput onSubmit={vi.fn()} status="streaming">
        <PromptInputSubmit onStop={vi.fn()} />
      </PromptInput>,
    )

    expect(ready).toContain("Show locations</textarea>")
    expect(ready).toContain('type="submit"')
    expect(streaming).toContain('aria-label="Stop generation"')
    expect(streaming).toContain('type="button"')
  })

  it("cancels the browser action before stopping generation", () => {
    const capture = vi.fn<(buttonProps: ComponentProps<"button">) => void>()
    const event = new Event("click", { cancelable: true })
    const stop = vi.fn(() => event.defaultPrevented)

    renderToStaticMarkup(
      <PromptInputSubmit
        status="streaming"
        onStop={stop}
        render={(buttonProps) => {
          capture(buttonProps)
          return <button {...buttonProps} />
        }}
      />,
    )

    const [button] = capture.mock.calls[0]
    const click = button.onClick as NonNullable<typeof button.onClick>
    click(event as unknown as Parameters<typeof click>[0])
    expect(stop).toHaveReturnedWith(true)
  })

  it("uses the form's generation status and localized controls", () => {
    const html = renderToStaticMarkup(
      <PromptInput
        labels={{ generating: "正在生成", message: "地图问题" }}
        onSubmit={vi.fn()}
        status="streaming"
      >
        <PromptInputTextarea />
        <PromptInputSubmit status="ready" />
      </PromptInput>,
    )

    expect(html).toContain('aria-label="地图问题"')
    expect(html).toContain('aria-label="正在生成"')
    expect(html).toContain('disabled=""')
  })

  it("gives a removable attachment a semantic list item and named action", () => {
    const html = renderToStaticMarkup(
      <Attachments variant="grid">
        <Attachment
          data={{
            type: "file",
            url: "data:application/geo+json,%7B%7D",
            mediaType: "application/geo+json",
            filename: "parks.geojson",
          }}
          onRemove={vi.fn()}
        >
          <AttachmentPreview />
          <AttachmentInfo />
          <AttachmentRemove
            className={({ disabled }) => (disabled ? "remove-disabled" : undefined)}
            disabled
          />
        </Attachment>
      </Attachments>,
    )

    expect(html).toContain("<ul")
    expect(html).toContain("<li")
    expect(html).toContain('data-slot="attachment-media"')
    expect(html).toContain('data-slot="attachment-content"')
    expect(html).toContain('data-slot="attachment-action"')
    expect(html).toContain('aria-label="Remove parks.geojson"')
    expect(html).toContain("absolute end-1 top-1 remove-disabled")
  })

  it("renders list attachments with default sizing and grouped actions", () => {
    const html = renderToStaticMarkup(
      <Attachments variant="list">
        <Attachment
          data={{
            type: "file",
            url: "data:text/plain,notes",
            mediaType: "text/plain",
            filename: "survey-notes.txt",
          }}
          onRemove={vi.fn()}
        >
          <AttachmentPreview />
          <AttachmentInfo showMediaType />
          <AttachmentRemove />
        </Attachment>
      </Attachments>,
    )

    expect(html).toContain('data-slot="attachment"')
    expect(html).toContain('data-size="default"')
    expect(html).toContain('data-slot="attachment-media"')
    expect(html).toContain('data-slot="attachment-content"')
    expect(html).toContain('data-slot="attachment-actions"')
    expect(html).toContain('data-slot="attachment-action"')
  })

  it("places tool layout classes on the disclosure root", () => {
    const html = renderToStaticMarkup(
      <Tool className={({ open }) => (open ? "max-w-md" : "max-w-sm")} defaultOpen>
        <ToolHeader state="input-available" statusLabel="正在运行" type="tool-map" />
        <ToolInput input={{}} label="参数" />
      </Tool>,
    )

    expect(html).toMatch(/<div[^>]+data-slot="tool"[^>]+class="[^"]+max-w-md"/)
    expect(html).toContain("正在运行")
    expect(html).toContain(">参数</p>")
  })

  it("keeps state-dependent classes on AI disclosure roots and triggers", () => {
    const html = renderToStaticMarkup(
      <>
        <Sources className={({ open }) => (open ? "sources-open" : undefined)} defaultOpen>
          <SourcesTrigger
            className={({ open }) => (open ? "sources-trigger-open" : undefined)}
            count={2}
          />
        </Sources>
        <Reasoning className={({ open }) => (open ? "reasoning-open" : undefined)} defaultOpen>
          <ReasoningTrigger
            className={({ open }) => (open ? "reasoning-trigger-open" : undefined)}
          />
        </Reasoning>
        <Tool defaultOpen>
          <ToolHeader
            className={({ open }) => (open ? "tool-header-open" : undefined)}
            state="input-available"
            type="tool-map"
          />
          <ToolContent>Tool result</ToolContent>
        </Tool>
      </>,
    )

    expect(html).toContain("min-w-0 sources-open")
    expect(html).toContain("group/sources-trigger sources-trigger-open")
    expect(html).toContain("min-w-0 reasoning-open")
    expect(html).toContain("group/reasoning-trigger reasoning-trigger-open")
    expect(html).toContain("tool-header-open")
    expect(html).toContain('data-slot="tool-content"')
  })

  it("renders a falsy tool result and escapes code before the highlighter loads", () => {
    expect(renderToStaticMarkup(<ToolOutput output={false} label="Output" />)).toContain("false")

    const code = renderToStaticMarkup(
      <CodeBlock code={"<example>\nvalue"} language="unrecognized" showLineNumbers />,
    )
    expect(code).toContain("&lt;example&gt;")
    expect(code).toContain('data-line="2"')
  })

  it("applies the standard medium radius to user message bubbles", () => {
    const html = renderToStaticMarkup(
      <Message from="user">
        <MessageContent>What is React?</MessageContent>
      </Message>,
    )

    expect(html).toContain('data-slot="bubble"')
    expect(html).toContain('data-slot="bubble-content"')
    expect(html).toContain("rounded-md")
  })
})
