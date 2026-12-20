import { CodeBlock } from "@/registry/ai-elements/code-block"
import type { LocalizedDemoProps } from "./types"

const GEOJSON = `{
  "type": "Feature",
  "geometry": {
    "type": "Point",
    "coordinates": [116.39, 39.90]
  },
  "properties": { "name": "Beijing" }
}`

export function AiCodeBlockOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  return (
    <section
      className="mx-auto w-full max-w-lg"
      aria-label={locale === "zh-CN" ? "GeoJSON 要素" : "GeoJSON feature"}
    >
      <CodeBlock code={GEOJSON} language="json" />
    </section>
  )
}
