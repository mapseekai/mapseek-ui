import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@registry/ui/accordion"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    singleSection: "基础手风琴（单开）",
    multipleSection: "多开手风琴",
    shippingQ: "你们有哪些配送方式？",
    shippingA: "我们提供标准（5-7 天）、加急（2-3 天）和次日达服务，国际订单享免运费。",
    returnsQ: "退换货政策是什么？",
    returnsA: "支持 30 天内退货。商品须保持未使用且保留原包装，退款将在 5-7 个工作日内处理。",
    supportQ: "如何联系客服支持？",
    supportA: "可通过电子邮件、在线聊天或电话联系我们，工作日将在 24 小时内回复。",
  },
  en: {
    singleSection: "Basic (single)",
    multipleSection: "Multiple",
    shippingQ: "What are your shipping options?",
    shippingA:
      "We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.",
    returnsQ: "What is your return policy?",
    returnsA:
      "Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.",
    supportQ: "How can I contact customer support?",
    supportA:
      "Reach us via email, live chat, or phone. We respond within 24 hours during business days.",
  },
} as const

export function AccordionOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="grid w-full max-w-lg gap-8">
      <section className="flex flex-col gap-3" data-demo="accordion-single">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.singleSection}
        </h4>
        <Accordion defaultValue={["shipping"]} className="max-w-lg">
          <AccordionItem value="shipping">
            <AccordionTrigger>{demoLabels.shippingQ}</AccordionTrigger>
            <AccordionContent>{demoLabels.shippingA}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>{demoLabels.returnsQ}</AccordionTrigger>
            <AccordionContent>{demoLabels.returnsA}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="support">
            <AccordionTrigger>{demoLabels.supportQ}</AccordionTrigger>
            <AccordionContent>{demoLabels.supportA}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section className="flex flex-col gap-3" data-demo="accordion-multiple">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.multipleSection}
        </h4>
        <Accordion multiple defaultValue={["shipping", "returns"]} className="max-w-lg">
          <AccordionItem value="shipping">
            <AccordionTrigger>{demoLabels.shippingQ}</AccordionTrigger>
            <AccordionContent>{demoLabels.shippingA}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>{demoLabels.returnsQ}</AccordionTrigger>
            <AccordionContent>{demoLabels.returnsA}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="support">
            <AccordionTrigger>{demoLabels.supportQ}</AccordionTrigger>
            <AccordionContent>{demoLabels.supportA}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  )
}
