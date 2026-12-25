import { Source, Sources, SourcesContent, SourcesTrigger } from "@/registry/ai-elements/sources"
import type { LocalizedDemoProps } from "./types"

export function AiSourcesOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <Sources className="mx-auto w-full max-w-md flex-col items-start">
      <SourcesTrigger count={2}>{isChinese ? "2 个来源" : "2 sources"}</SourcesTrigger>
      <SourcesContent>
        <Source
          href="https://www.rfc-editor.org/rfc/rfc7946"
          title={isChinese ? "GeoJSON 格式规范" : "GeoJSON format specification"}
        />
        <Source
          href="https://epsg.io/4326"
          title={isChinese ? "WGS 84 坐标系" : "WGS 84 coordinate reference system"}
        />
      </SourcesContent>
    </Sources>
  )
}
