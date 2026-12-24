import { Button } from "@registry/ui/button"
import { Checkbox } from "@registry/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@registry/ui/field"
import { Input } from "@registry/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@registry/ui/select"
import { Textarea } from "@registry/ui/textarea"
import type { LocalizedDemoProps } from "./types"

const months = [
  { label: "MM", value: null },
  { label: "01", value: "01" },
  { label: "02", value: "02" },
  { label: "03", value: "03" },
  { label: "04", value: "04" },
  { label: "05", value: "05" },
  { label: "06", value: "06" },
  { label: "07", value: "07" },
  { label: "08", value: "08" },
  { label: "09", value: "09" },
  { label: "10", value: "10" },
  { label: "11", value: "11" },
  { label: "12", value: "12" },
]

const years = [
  { label: "YYYY", value: null },
  { label: "2025", value: "2025" },
  { label: "2026", value: "2026" },
  { label: "2027", value: "2027" },
  { label: "2028", value: "2028" },
  { label: "2029", value: "2029" },
]

const labels = {
  "zh-CN": {
    paymentTitle: "付款方式",
    paymentDesc: "所有交易均加密处理，保障账户安全。",
    nameLabel: "持卡人姓名",
    namePlaceholder: "张三",
    cardLabel: "银行卡号",
    cardDesc: "请输入 16 位卡号",
    month: "月",
    year: "年",
    cvv: "CVV",
    billingTitle: "账单地址",
    billingDesc: "与付款方式关联的账单地址",
    sameAsShipping: "与收货地址相同",
    comments: "备注",
    commentsPlaceholder: "填写附加说明...",
    invalidEmail: "无效邮箱地址",
    invalidError: "请输入有效的邮箱地址。",
    submit: "提交",
    cancel: "取消",
  },
  en: {
    paymentTitle: "Payment Method",
    paymentDesc: "All transactions are secure and encrypted.",
    nameLabel: "Name on Card",
    namePlaceholder: "Evil Rabbit",
    cardLabel: "Card Number",
    cardDesc: "Enter your 16-digit card number",
    month: "Month",
    year: "Year",
    cvv: "CVV",
    billingTitle: "Billing Address",
    billingDesc: "The billing address associated with your payment method",
    sameAsShipping: "Same as shipping address",
    comments: "Comments",
    commentsPlaceholder: "Add any additional comments",
    invalidEmail: "Invalid email",
    invalidError: "Please enter a valid email address.",
    submit: "Submit",
    cancel: "Cancel",
  },
} as const

export function FieldOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="grid w-full max-w-sm gap-8">
      <FieldSet data-demo="field-basic">
        <FieldLegend>{demoLabels.paymentTitle}</FieldLegend>
        <FieldDescription>{demoLabels.paymentDesc}</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="checkout-card-name">{demoLabels.nameLabel}</FieldLabel>
            <Input id="checkout-card-name" placeholder={demoLabels.namePlaceholder} required />
          </Field>
          <Field>
            <FieldLabel htmlFor="checkout-card-number">{demoLabels.cardLabel}</FieldLabel>
            <Input id="checkout-card-number" placeholder="1234 5678 9012 3456" required />
            <FieldDescription>{demoLabels.cardDesc}</FieldDescription>
          </Field>
          <div className="grid grid-cols-3 gap-4">
            <Field>
              <FieldLabel htmlFor="checkout-exp-month">{demoLabels.month}</FieldLabel>
              <Select items={months}>
                <SelectTrigger id="checkout-exp-month">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {months.slice(1).map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="checkout-exp-year">{demoLabels.year}</FieldLabel>
              <Select items={years}>
                <SelectTrigger id="checkout-exp-year">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {years.slice(1).map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="checkout-cvv">{demoLabels.cvv}</FieldLabel>
              <Input id="checkout-cvv" placeholder="123" required />
            </Field>
          </div>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <FieldSet data-demo="field-horizontal">
        <FieldLegend>{demoLabels.billingTitle}</FieldLegend>
        <FieldDescription>{demoLabels.billingDesc}</FieldDescription>
        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="checkout-same-as-shipping" defaultChecked />
            <FieldLabel htmlFor="checkout-same-as-shipping">{demoLabels.sameAsShipping}</FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="checkout-comments">{demoLabels.comments}</FieldLabel>
          <Textarea id="checkout-comments" placeholder={demoLabels.commentsPlaceholder} />
        </Field>
        <Field data-demo="field-invalid" data-invalid>
          <FieldLabel htmlFor="field-invalid-email">{demoLabels.invalidEmail}</FieldLabel>
          <Input id="field-invalid-email" defaultValue="invalid@" aria-invalid />
          <FieldError>{demoLabels.invalidError}</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Button type="button">{demoLabels.submit}</Button>
          <Button variant="outline" type="button">
            {demoLabels.cancel}
          </Button>
        </Field>
      </FieldGroup>
    </div>
  )
}
