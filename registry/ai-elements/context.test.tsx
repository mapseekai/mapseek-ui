import type * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, it, vi } from "vitest"

vi.mock("@/registry/ui/hover-card", async () => {
  const actual = await vi.importActual<typeof import("@/registry/ui/hover-card")>(
    "@/registry/ui/hover-card",
  )
  return {
    ...actual,
    HoverCard: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
    HoverCardTrigger: ({ render }: { render: React.ReactElement }) => render,
    HoverCardContent: ({
      variant = "default",
      className,
      children,
      ...props
    }: React.ComponentProps<"div"> & { variant?: "default" | "flush" }) => (
      <div
        data-slot="hover-card-content"
        data-variant={variant}
        className={[variant === "flush" ? "p-0" : "p-3", className].filter(Boolean).join(" ")}
        {...props}
      >
        {children}
      </div>
    ),
  }
})

import {
  Context,
  ContextContent,
  ContextContentBody,
  ContextContentFooter,
  ContextContentHeader,
  ContextInputUsage,
  ContextOutputUsage,
  ContextTrigger,
} from "./context"

it("renders token usage percentage and breakdown without external token libraries", () => {
  const html = renderToStaticMarkup(
    <Context
      defaultOpen
      maxTokens={128_000}
      costUsd={0.04}
      usage={{ inputTokens: 32_000, outputTokens: 8_000 }}
      usedTokens={40_000}
    >
      <ContextTrigger />
      <ContextContent>
        <ContextContentHeader />
        <ContextContentBody>
          <ContextInputUsage costText="$0.02" />
          <ContextOutputUsage costText="$0.02" />
        </ContextContentBody>
        <ContextContentFooter />
      </ContextContent>
    </Context>,
  )

  expect(html).toContain('data-slot="context-trigger"')
  expect(html).toContain("31.3%")
  expect(html).toContain('aria-label="Model context usage"')
  expect(html).toContain('data-variant="flush"')
  expect(html).toContain("p-0")
  expect(html).toContain("bg-muted/50")
  expect(html).toContain("$0.04")
  expect(html).toContain("$0.02")
})

it("keeps 4 decimals for tiny sub-cent costs", () => {
  const html = renderToStaticMarkup(
    <Context defaultOpen maxTokens={128_000} costUsd={0.0025} usedTokens={1000}>
      <ContextContent>
        <ContextContentFooter />
      </ContextContent>
    </Context>,
  )

  expect(html).toContain("$0.0025")
})
