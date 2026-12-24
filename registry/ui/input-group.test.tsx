import type * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

vi.mock("@/registry/ui/button", () => ({
  Button: ({ children, ...props }: React.ComponentProps<"button">) => (
    <button {...props}>{children}</button>
  ),
}))

vi.mock("@/registry/ui/input", () => ({
  Input: (props: React.ComponentProps<"input">) => <input {...props} />,
}))

vi.mock("@/registry/ui/textarea", () => ({
  Textarea: (props: React.ComponentProps<"textarea">) => <textarea {...props} />,
}))

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group"

describe("InputGroupAddon", () => {
  it("renders a group container instead of a nested button role", () => {
    const html = renderToStaticMarkup(
      <InputGroup>
        <InputGroupInput placeholder="Search" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Go</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    )

    expect(html).toContain('role="group"')
    expect(html).not.toContain('role="button"')
    expect(html).toContain('data-slot="input-group-addon"')
    expect(html).toContain("<button")
  })

  it("exposes data-disabled when disabled is passed", () => {
    const html = renderToStaticMarkup(
      <InputGroup>
        <InputGroupInput disabled />
        <InputGroupAddon align="inline-end" disabled>
          px
        </InputGroupAddon>
      </InputGroup>,
    )

    expect(html).toContain('data-disabled="true"')
  })
})
