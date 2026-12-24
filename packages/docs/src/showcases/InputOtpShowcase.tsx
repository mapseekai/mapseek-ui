import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@registry/ui/input-otp"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basic: "基础 6 位验证码",
    grouped: "分组验证码",
  },
  en: {
    basic: "Basic 6-digit code",
    grouped: "With separator",
  },
} as const

export function InputOtpOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2" data-demo="input-otp-basic">
        <span className="text-body-sm-medium text-muted-foreground">{demoLabels.basic}</span>
        <InputOTP maxLength={6} defaultValue="123456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
      <div className="flex flex-col gap-2" data-demo="input-otp-grouped">
        <span className="text-body-sm-medium text-muted-foreground">{demoLabels.grouped}</span>
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    </div>
  )
}
