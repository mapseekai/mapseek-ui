import { Checkbox } from "@registry/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@registry/ui/field"
import { Label } from "@registry/ui/label"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    acceptTerms: "接受条款和条件",
    acceptDesc: "点击此复选框即表示你同意相关服务条款。",
    enableNotifications: "启用通知",
    enableDesc: "你可以随时启用或禁用通知。",
    checked: "已勾选",
    unchecked: "未勾选",
  },
  en: {
    acceptTerms: "Accept terms and conditions",
    acceptDesc: "By clicking this checkbox, you agree to the terms.",
    enableNotifications: "Enable notifications",
    enableDesc: "You can enable or disable notifications at any time.",
    checked: "Checked",
    unchecked: "Unchecked",
  },
} as const

export function CheckboxOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [checked, setChecked] = useState(true)

  return (
    <FieldGroup className="max-w-sm" data-demo="checkbox-states">
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox" name="terms-checkbox" />
        <Label htmlFor="terms-checkbox">{demoLabels.acceptTerms}</Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-2"
          name="terms-checkbox-2"
          checked={checked}
          onCheckedChange={setChecked}
          data-demo="checkbox-controlled"
        />
        <FieldContent>
          <FieldLabel htmlFor="terms-checkbox-2">{demoLabels.acceptTerms}</FieldLabel>
          <FieldDescription>{demoLabels.acceptDesc}</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
        <FieldLabel htmlFor="toggle-checkbox">{demoLabels.enableNotifications}</FieldLabel>
      </Field>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
          <FieldContent>
            <FieldTitle>{demoLabels.enableNotifications}</FieldTitle>
            <FieldDescription>{demoLabels.enableDesc}</FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}
