import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@registry/ui/timeline"
import { IconCheck, IconCloudUpload, IconDatabaseImport, IconMap2 } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const overviewItems = {
  "zh-CN": [
    {
      step: 1,
      date: "2026-03-01",
      title: "导入矢量数据",
      content: "完成 GeoPackage 宗地与路网要素入库，共写入 12,480 条有效几何。",
    },
    {
      step: 2,
      date: "2026-03-04",
      title: "构建空间索引",
      content: "在 EPSG:4326 坐标系下生成 R-tree 索引，边界检索耗时降至 18ms。",
    },
    {
      step: 3,
      date: "2026-03-09",
      title: "发布矢量瓦片",
      content: "已生成 0–16 级切片并同步至测试环境供样式验收。",
    },
    {
      step: 4,
      date: "2026-03-14",
      title: "生产环境上线",
      content: "等待变更审批通过后切换生产服务别名。",
    },
  ],
  en: [
    {
      step: 1,
      date: "2026-03-01",
      title: "Dataset ingested",
      content: "Imported 12,480 validated parcel and road geometries from GeoPackage.",
    },
    {
      step: 2,
      date: "2026-03-04",
      title: "Spatial index built",
      content: "Generated an EPSG:4326 R-tree index, lowering bbox queries to 18ms.",
    },
    {
      step: 3,
      date: "2026-03-09",
      title: "Vector tiles staged",
      content: "Built zoom levels 0–16 and synced tiles to staging for style review.",
    },
    {
      step: 4,
      date: "2026-03-14",
      title: "Production rollout",
      content: "Queued for alias switch once release sign-off completes.",
    },
  ],
} as const

export function TimelineOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const items = overviewItems[locale]

  return (
    <div className="w-full max-w-lg">
      <Timeline defaultValue={3} data-demo="timeline-overview">
        {items.map((item) => (
          <TimelineItem key={item.step} step={item.step}>
            <TimelineHeader>
              <TimelineDate>{item.date}</TimelineDate>
              <TimelineTitle>{item.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineIndicator />
            <TimelineSeparator />
            <TimelineContent>{item.content}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}

const indicatorItems = {
  "zh-CN": [
    {
      step: 1,
      date: "09:10",
      title: "校验坐标参考系",
      content: "确认输入图层为 EPSG:4490 并完成重投影。",
      icon: IconDatabaseImport,
    },
    {
      step: 2,
      date: "09:14",
      title: "生成切片金字塔",
      content: "已完成 4 个波段的栅格概览层构建。",
      icon: IconMap2,
    },
    {
      step: 3,
      date: "09:18",
      title: "发布瓦片服务",
      content: "待推送到边缘缓存节点。",
      icon: IconCloudUpload,
    },
  ],
  en: [
    {
      step: 1,
      date: "09:10",
      title: "Verify CRS",
      content: "Validated EPSG:4490 source projection and reprojected bounds.",
      icon: IconDatabaseImport,
    },
    {
      step: 2,
      date: "09:14",
      title: "Build raster pyramids",
      content: "Generated 4-band overview levels for fast viewport panning.",
      icon: IconMap2,
    },
    {
      step: 3,
      date: "09:18",
      title: "Publish tile service",
      content: "Waiting to push manifests to edge cache nodes.",
      icon: IconCloudUpload,
    },
  ],
} as const

export function TimelineIndicatorsDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const items = indicatorItems[locale]

  return (
    <div className="grid w-full max-w-2xl gap-8 md:grid-cols-2">
      <Timeline defaultValue={2} data-demo="timeline-indicators-icon">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <TimelineItem key={item.step} step={item.step}>
              <TimelineHeader>
                <TimelineDate>{item.date}</TimelineDate>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineIndicator variant="icon">
                <Icon aria-hidden />
              </TimelineIndicator>
              <TimelineSeparator />
              <TimelineContent>{item.content}</TimelineContent>
            </TimelineItem>
          )
        })}
      </Timeline>

      <Timeline defaultValue={2} data-demo="timeline-indicators-dot">
        {items.map((item) => (
          <TimelineItem key={item.step} step={item.step}>
            <TimelineHeader>
              <TimelineDate>{item.date}</TimelineDate>
              <TimelineTitle>{item.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineIndicator variant="dot" />
            <TimelineSeparator />
            <TimelineContent>{item.content}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}

const horizontalItems = {
  "zh-CN": [
    {
      step: 1,
      date: "阶段 1",
      title: "数据校验",
      content: "拓扑与属性检查通过。",
    },
    {
      step: 2,
      date: "阶段 2",
      title: "切片构建",
      content: "矢量与栅格瓦片已生成。",
    },
    {
      step: 3,
      date: "阶段 3",
      title: "服务发布",
      content: "等待生产切换确认。",
    },
  ],
  en: [
    {
      step: 1,
      date: "Stage 1",
      title: "Validation",
      content: "Topology and schema checks passed.",
    },
    {
      step: 2,
      date: "Stage 2",
      title: "Tile build",
      content: "Vector and raster tiles generated.",
    },
    {
      step: 3,
      date: "Stage 3",
      title: "Release",
      content: "Awaiting production cutover.",
    },
  ],
} as const

export function TimelineHorizontalDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const items = horizontalItems[locale]

  return (
    <div className="w-full max-w-2xl overflow-x-auto">
      <Timeline defaultValue={2} orientation="horizontal" data-demo="timeline-horizontal">
        {items.map((item) => (
          <TimelineItem key={item.step} step={item.step}>
            <TimelineHeader>
              <TimelineDate>{item.date}</TimelineDate>
              <TimelineTitle>{item.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineIndicator variant="icon">
              <IconCheck aria-hidden />
            </TimelineIndicator>
            <TimelineSeparator />
            <TimelineContent>{item.content}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}
