import { Alert, AlertAction, AlertDescription, AlertTitle } from "@registry/ui/alert"
import { Button } from "@registry/ui/button"
import { IconAlertTriangle, IconCircleCheck, IconRefresh } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    defaultSection: "信息提示 (default)",
    destructiveSection: "危险告警 (destructive)",
    actionSection: "带操作按钮 (AlertAction)",
    readyTitle: "样式有效",
    readyDescription: "图层样式已通过校验，可以保存并发布。",
    errorTitle: "数据源不可用",
    errorDescription: "请检查服务地址和访问凭据后重试。",
    retry: "重新连接",
  },
  en: {
    defaultSection: "Info alert (default)",
    destructiveSection: "Destructive alert (destructive)",
    actionSection: "With action (AlertAction)",
    readyTitle: "Style is valid",
    readyDescription: "The layer style passed validation and is ready to publish.",
    errorTitle: "Data source unavailable",
    errorDescription: "Check the service URL and credentials, then try again.",
    retry: "Reconnect",
  },
}

export function AlertOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.defaultSection}
        </h4>
        <div>
          <Alert data-demo="alert-default">
            <IconCircleCheck aria-hidden="true" />
            <AlertTitle>{demoLabels.readyTitle}</AlertTitle>
            <AlertDescription>{demoLabels.readyDescription}</AlertDescription>
          </Alert>
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.destructiveSection}
        </h4>
        <div>
          <Alert data-demo="alert-destructive" variant="destructive">
            <IconAlertTriangle aria-hidden="true" />
            <AlertTitle>{demoLabels.errorTitle}</AlertTitle>
            <AlertDescription>{demoLabels.errorDescription}</AlertDescription>
          </Alert>
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.actionSection}
        </h4>
        <div>
          <Alert variant="destructive">
            <IconAlertTriangle aria-hidden="true" />
            <AlertTitle>{demoLabels.errorTitle}</AlertTitle>
            <AlertDescription>{demoLabels.errorDescription}</AlertDescription>
            <AlertAction>
              <Button size="xs" variant="outline" type="button">
                <IconRefresh data-icon="inline-start" />
                {demoLabels.retry}
              </Button>
            </AlertAction>
          </Alert>
        </div>
      </section>
    </div>
  )
}
