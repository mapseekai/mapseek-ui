import { InlineCitation } from "@/registry/ai-elements/inline-citation"
import type { LocalizedDemoProps } from "./types"

export function AiInlineCitationOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <p className="mx-auto w-full max-w-md text-body-md/relaxed">
      <InlineCitation
        labels={{
          title: isChinese ? "来源" : "Sources",
          previous: isChinese ? "上一个来源" : "Previous source",
          next: isChinese ? "下一个来源" : "Next source",
          openSource: isChinese ? "打开来源" : "Open source",
        }}
        sources={[
          {
            title: isChinese ? "GeoJSON 位置格式" : "GeoJSON positions",
            href: "https://www.rfc-editor.org/rfc/rfc7946#section-3.1.1",
            description: isChinese
              ? "RFC 7946 第 3.1.1 节定义了位置数组及坐标顺序。"
              : "RFC 7946 §3.1.1 defines the position array and coordinate order.",
          },
          {
            title: isChinese ? "WGS 84 坐标系" : "WGS 84 coordinate reference system",
            href: "https://epsg.io/4326",
            description: isChinese
              ? "查看 WGS 84 地理坐标系的参考参数。"
              : "See the reference properties of the WGS 84 geographic coordinate reference system.",
          },
        ]}
      >
        {isChinese
          ? "GeoJSON 使用 WGS 84，位置数组先写经度，再写纬度。"
          : "GeoJSON uses WGS 84 and lists longitude before latitude."}
      </InlineCitation>
    </p>
  )
}
