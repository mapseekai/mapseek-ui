import type { ButtonHTMLAttributes, ReactElement } from "react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

vi.mock("@/registry/ui/dialog", () => ({
  Dialog: (props: ButtonHTMLAttributes<HTMLDivElement>) => <div {...props} />,
  DialogContent: (props: ButtonHTMLAttributes<HTMLDivElement>) => <div {...props} />,
}))

vi.mock("@/registry/ui/input-group", () => ({
  InputGroup: (props: ButtonHTMLAttributes<HTMLDivElement>) => <div {...props} />,
  InputGroupAddon: (props: ButtonHTMLAttributes<HTMLDivElement>) => <div {...props} />,
}))

import { Command, CommandInput } from "./command"

describe("Command", () => {
  it("owns a visible border boundary when used standalone", () => {
    const command = Command({}) as ReactElement<{ className: string }>
    const classes = command.props.className.split(/\s+/)

    expect(classes).toContain("border")
    expect(classes).toContain("border-border")
    expect(classes).not.toContain("ring-1")
  })

  it("uses the transparent search input treatment without muted fill", () => {
    const wrapper = CommandInput({}) as ReactElement<{
      children: ReactElement<{ className: string }>
    }>
    const inputGroup = wrapper.props.children
    const classes = inputGroup.props.className.split(/\s+/)

    expect(classes).toContain("rounded-md")
    expect(classes).not.toContain("bg-muted/50")
    expect(classes).toContain("border-border/60")
  })
})
