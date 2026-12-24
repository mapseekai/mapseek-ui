import { Alert, AlertDescription, AlertTitle } from "@registry/ui/alert"
import { IconAlertCircle, IconCircleCheck, IconInfoCircle } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    paidTitle: "付款成功",
    paidDesc: "你的 ¥199.00 付款已处理完成，电子收据已发送至你的邮箱。",
    featureTitle: "新功能已上线",
    featureDesc: "现已支持深色模式，可在账户设置中开启。",
    errorTitle: "支付失败",
    errorDesc: "你的会话已过期，请重新登录后重试。",
  },
  en: {
    paidTitle: "Payment successful",
    paidDesc:
      "Your payment of $29.99 has been processed. A receipt has been sent to your email address.",
    featureTitle: "New feature available",
    featureDesc: "We've added dark mode support. You can enable it in your account settings.",
    errorTitle: "Your session has expired",
    errorDesc: "Please sign in again to continue.",
  },
} as const

export function AlertOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert data-demo="alert-default">
        <IconCircleCheck aria-hidden />
        <AlertTitle>{demoLabels.paidTitle}</AlertTitle>
        <AlertDescription>{demoLabels.paidDesc}</AlertDescription>
      </Alert>
      <Alert>
        <IconInfoCircle aria-hidden />
        <AlertTitle>{demoLabels.featureTitle}</AlertTitle>
        <AlertDescription>{demoLabels.featureDesc}</AlertDescription>
      </Alert>
      <Alert data-demo="alert-destructive" variant="destructive">
        <IconAlertCircle aria-hidden />
        <AlertTitle>{demoLabels.errorTitle}</AlertTitle>
        <AlertDescription>{demoLabels.errorDesc}</AlertDescription>
      </Alert>
    </div>
  )
}
