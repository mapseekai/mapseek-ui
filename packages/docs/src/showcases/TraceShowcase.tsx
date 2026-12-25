"use client"

import { IconAlertCircle, IconCheck, IconLoader2, IconSearch } from "@tabler/icons-react"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/ui/trace"
import type { LocalizedDemoProps } from "./types"

export function TraceOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <div className="mx-auto w-full max-w-lg">
      <Trace>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <IconSearch />
              </TraceIcon>
              <TraceTitle>
                {isChinese ? "已检索宗地与路网空间索引" : "Searched parcel and road spatial index"}
              </TraceTitle>
              <TraceDescription>42ms</TraceDescription>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            {isChinese
              ? "在 EPSG:4326 范围内匹配到 128 条相交要素，已过滤无效几何并按面积降序排列。"
              : "Matched 128 intersecting features in EPSG:4326, filtered invalid geometries, and sorted by area."}
          </TraceCollapsibleContent>
        </TraceCollapsible>

        <TraceLine status="running">
          <TraceIcon>
            <IconLoader2 className="motion-safe:animate-spin" />
          </TraceIcon>
          <TraceTitle>
            {isChinese ? "正在计算缓冲区叠置面积..." : "Computing buffer overlay area..."}
          </TraceTitle>
        </TraceLine>

        <TraceLine status="pending">
          <TraceIcon>
            <IconCheck />
          </TraceIcon>
          <TraceTitle>
            {isChinese ? "等待生成 GeoPackage 导出包" : "Waiting to generate GeoPackage export"}
          </TraceTitle>
        </TraceLine>

        <TraceLine status="error">
          <TraceIcon>
            <IconAlertCircle />
          </TraceIcon>
          <TraceTitle>
            {isChinese ? "底图瓦片校验超时" : "Basemap tile validation timed out"}
          </TraceTitle>
          <TraceDescription>5.0s</TraceDescription>
        </TraceLine>
      </Trace>
    </div>
  )
}
