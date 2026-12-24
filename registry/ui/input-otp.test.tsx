import { OTPInputContext } from "input-otp"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "./input-otp"

function renderSlot(slot: {
  char: string | null
  hasFakeCaret: boolean
  isActive: boolean
  placeholderChar: string | null
}) {
  return renderToStaticMarkup(
    <OTPInputContext.Provider value={{ isFocused: true, isHovering: false, slots: [slot] }}>
      <InputOTPSlot index={0} />
    </OTPInputContext.Provider>,
  )
}

describe("InputOTP", () => {
  it("uses token-rounded slots with the contract focus ring", () => {
    const markup = renderSlot({
      char: null,
      hasFakeCaret: false,
      isActive: true,
      placeholderChar: null,
    })

    expect(markup).toContain("first:rounded-s-md")
    expect(markup).toContain("last:rounded-e-md")
    expect(markup).toContain("border-input")
    expect(markup).toContain("focus-visible:border-ring")
    expect(markup).toContain("focus-visible:ring-(length:--focus-ring-width)")
    expect(markup).toContain("focus-visible:ring-ring/20")
  })

  it("marks the root, groups, and separators with component slots", () => {
    const markup = renderToStaticMarkup(
      <InputOTP maxLength={1} onChange={() => undefined} value="">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
        </InputOTPGroup>
        <InputOTPSeparator />
      </InputOTP>,
    )

    expect(markup).toContain('data-slot="input-otp"')
    expect(markup).toContain('data-slot="input-otp-group"')
    expect(markup).toContain('data-slot="input-otp-separator"')
  })

  it("supports defaultValue without triggering a controlled/uncontrolled error", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined)
    try {
      const markup = renderToStaticMarkup(
        <InputOTP maxLength={6} defaultValue="123456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>,
      )

      for (const digit of ["1", "2", "3", "4", "5", "6"]) {
        expect(markup).toContain(`>${digit}<`)
      }
      expect(markup).toContain('value="123456"')
      expect(errorSpy).not.toHaveBeenCalled()
    } finally {
      errorSpy.mockRestore()
    }
  })

  it("renders a controlled value into its matching slot", () => {
    const markup = renderSlot({
      char: "4",
      hasFakeCaret: false,
      isActive: true,
      placeholderChar: null,
    })

    expect(markup).toContain(">4<")
    expect(markup).toContain('data-active="true"')
  })
})
