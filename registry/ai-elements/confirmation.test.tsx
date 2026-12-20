import type { ComponentProps } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { beforeEach, describe, expect, it, vi } from "vitest"
import type { Button } from "@/registry/ui/button"
import { Confirmation } from "./confirmation"

type ButtonProps = ComponentProps<typeof Button>
type ButtonClick = NonNullable<ButtonProps["onClick"]>
const observeButton = vi.hoisted(() => vi.fn<(props: ButtonProps) => void>())

vi.mock("@/registry/ui/button", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/registry/ui/button")>()
  return {
    Button(props: ButtonProps) {
      observeButton(props)
      return <actual.Button {...props} />
    },
  }
})

beforeEach(() => {
  observeButton.mockClear()
})

describe("Confirmation", () => {
  it("only exposes decision buttons for a requested approval", () => {
    const props = { title: "Export a layer", onDecision: vi.fn() }
    const requested = renderToStaticMarkup(
      <Confirmation {...props} labels={{ approve: "允许导出" }} state={{ status: "requested" }} />,
    )

    expect(requested).toContain('role="status"')
    expect(requested).toContain("Awaiting approval")
    expect(requested).toContain(">允许导出</button>")
    expect(observeButton.mock.calls.map(([button]) => button.type)).toEqual(["button", "button"])

    observeButton.mockClear()
    const pending = renderToStaticMarkup(<Confirmation {...props} state={{ status: "pending" }} />)
    const approved = renderToStaticMarkup(
      <Confirmation {...props} state={{ status: "approved", reason: "Approved by the owner." }} />,
    )
    const denied = renderToStaticMarkup(<Confirmation {...props} state={{ status: "denied" }} />)

    expect(pending).toContain('data-status="pending"')
    expect(approved).toContain('data-status="approved"')
    expect(approved).toContain("Approved by the owner.")
    expect(denied).toContain('data-status="denied"')
    expect(observeButton).not.toHaveBeenCalled()
  })

  it("emits a single decision while the callback is pending and permits retry after rejection", async () => {
    let reject: (error: Error) => void = () => {}
    const onDecision = vi.fn(
      () =>
        new Promise<void>((_resolve, rejectRequest) => {
          reject = rejectRequest
        }),
    )

    renderToStaticMarkup(
      <Confirmation
        onDecision={onDecision}
        state={{ status: "requested" }}
        title="Export a layer"
      />,
    )

    const approve = observeButton.mock.calls.find(([button]) => button.children === "Approve")?.[0]
      .onClick
    const deny = observeButton.mock.calls.find(([button]) => button.children === "Deny")?.[0]
      .onClick
    const event = new Event("click") as unknown as Parameters<ButtonClick>[0]

    expect(approve).toBeTypeOf("function")
    expect(deny).toBeTypeOf("function")
    approve?.(event)
    deny?.(event)
    expect(onDecision.mock.calls).toEqual([["approve"]])

    const error = new Error("Network unavailable")
    reject(error)
    await expect(onDecision.mock.results[0].value).rejects.toThrow(error)
    onDecision.mockResolvedValueOnce()
    deny?.(event)
    expect(onDecision.mock.calls).toEqual([["approve"], ["deny"]])
  })

  it("preserves block content in the server-rendered description, error and reason", () => {
    const props = {
      description: <div>Export includes the current map extent.</div>,
      onDecision: vi.fn(),
      title: "Export a layer",
    }
    const requested = renderToStaticMarkup(
      <Confirmation
        {...props}
        state={{ status: "requested", error: <div>Check the layer permissions.</div> }}
      />,
    )
    const denied = renderToStaticMarkup(
      <Confirmation
        {...props}
        state={{ status: "denied", reason: <div>The layer is read-only.</div> }}
      />,
    )

    expect(requested).toContain("><div>Export includes the current map extent.</div></div>")
    expect(requested).toMatch(
      /<div[^>]*role="alert"><div>Check the layer permissions\.<\/div><\/div>/,
    )
    expect(denied).toContain("><div>The layer is read-only.</div></div>")
  })
})
