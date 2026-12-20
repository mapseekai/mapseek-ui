"use client"

import { Badge } from "@registry/ui/badge"
import { Button } from "@registry/ui/button"
import { Input } from "@registry/ui/input"
import {
  IconArrowRight,
  IconBox,
  IconComponents,
  IconMap2,
  IconSparkles,
} from "@tabler/icons-react"
import Link from "next/link"
import { useMemo, useState } from "react"
import { getRegistryDocItems } from "../RegistryItem/registry-data"
import styles from "./styles.module.css"

type RadiusPreset = "4" | "3" | "0"

export type DocsHomeProps = {
  readonly locale: "zh-CN" | "en"
}

const RADIUS_PRESETS: readonly {
  readonly id: RadiusPreset
  readonly labelZh: string
  readonly labelEn: string
}[] = [
  { id: "4", labelZh: "4px 微圆角", labelEn: "4px Crisp" },
  { id: "3", labelZh: "3px 紧凑", labelEn: "3px Tight" },
  { id: "0", labelZh: "0px 直角", labelEn: "0px Sharp" },
]

export function DocsHome({ locale }: DocsHomeProps) {
  const [radiusPreset, setRadiusPreset] = useState<RadiusPreset>("4")
  const prefix = locale === "en" ? "/en" : ""

  const stats = useMemo(() => {
    const primitives = getRegistryDocItems("primitive")
    const blocks = getRegistryDocItems("block")
    const aiCount = primitives.filter((item) => item.group === "ai-chat").length
    return {
      uiCount: primitives.length - aiCount,
      aiCount,
      blockCount: blocks.length,
      totalCount: primitives.length + blocks.length,
    }
  }, [])

  const copy =
    locale === "en"
      ? {
          eyebrow: "Mapseek UI · Spatial Design System",
          headline: "Source-owned components for maps, spatial data, and operational UI.",
          subline:
            "Built for high-density GIS workbenches, vector style editors, and AI-assisted map agents. Copy straight into your source tree via shadcn registry.",
          ctaBlocks: "Explore GIS Blocks",
          ctaComponents: "Browse Primitives",
          ctaInstall: "Installation",
          statUi: "UI Primitives",
          statBlocks: "GIS Blocks",
          statAi: "AI & Chat",
          statTotal: "Registry Items",
          tokenTitle: "Live Radius Token",
          tokenDesc:
            "Switch --radius across the sample card to compare crisp micro-rounding against zero-radius geometry.",
          sampleTag: "Vector Layer",
          sampleTitle: "Road Network Style",
          sampleInputPlaceholder: "Filter by highway class...",
          samplePrimary: "Apply style",
          sampleSecondary: "Reset",
          domainBlocksTitle: "GIS & Spatial Blocks",
          domainBlocksDesc:
            "Controlled panels for layer trees, MapLibre style editing, attribute tables, CRS pickers, and resource catalogs.",
          domainUiTitle: "Core UI Primitives",
          domainUiDesc:
            "Accessible, high-density interactive primitives styled with semantic tokens and crisp micro-radius geometry.",
          domainAiTitle: "AI & Chat Elements",
          domainAiDesc:
            "Streaming markdown, tool traces, reasoning blocks, artifacts, and prompt inputs for geospatial copilots.",
          viewAll: "View all",
        }
      : {
          eyebrow: "Mapseek UI · 空间数据设计系统",
          headline: "面向地图、空间数据与运维界面的源码级组件库。",
          subline:
            "专为高密度 GIS 工作台、矢量样式编辑器与 AI 地图助手打造。通过 shadcn registry 直接拷贝源码入库，完全自主可控。",
          ctaBlocks: "浏览 GIS 业务组件",
          ctaComponents: "浏览基础原语",
          ctaInstall: "安装指南",
          statUi: "基础原语",
          statBlocks: "GIS 业务组件",
          statAi: "AI 与对话",
          statTotal: "组件总数",
          tokenTitle: "圆角 Token 实时对比",
          tokenDesc: "在右侧真实组件样板上实时切换 --radius，直观对比微圆角与直角工程质感。",
          sampleTag: "矢量图层",
          sampleTitle: "道路网络样式",
          sampleInputPlaceholder: "按道路等级筛选要素…",
          samplePrimary: "应用样式",
          sampleSecondary: "重置",
          domainBlocksTitle: "GIS 地图与空间业务组件",
          domainBlocksDesc:
            "覆盖图层面板、样式表达式编辑器、属性表、坐标系选择器、像元探测与资源运维抽屉。",
          domainUiTitle: "基础原语与高密度表单",
          domainUiDesc:
            "统一语义 Token、微圆角与克制装饰阴影，适配高信息密度的数据工具栏与属性表单。",
          domainAiTitle: "AI Agent 与对话要素",
          domainAiDesc: "内置流式消息、工具调用追踪、推理折叠、引用来源与成果面板，开箱即用。",
          viewAll: "查看全部",
        }

  const domains = [
    {
      id: "blocks",
      icon: <IconMap2 size={18} stroke={1.75} />,
      title: copy.domainBlocksTitle,
      description: copy.domainBlocksDesc,
      count: stats.blockCount,
      href: `${prefix}/blocks`,
      chips: [
        { label: "LayerPanel", href: `${prefix}/blocks/layer-panel` },
        { label: "LayerStyleEditor", href: `${prefix}/blocks/layer-style-editor` },
        { label: "AttrTable", href: `${prefix}/blocks/attr-table` },
        { label: "MapControls", href: `${prefix}/blocks/map-controls` },
        { label: "ResourceGrid", href: `${prefix}/blocks/resource-grid` },
      ],
    },
    {
      id: "primitives",
      icon: <IconComponents size={18} stroke={1.75} />,
      title: copy.domainUiTitle,
      description: copy.domainUiDesc,
      count: stats.uiCount,
      href: `${prefix}/components`,
      chips: [
        { label: "Button", href: `${prefix}/components/button` },
        { label: "Command", href: `${prefix}/components/command` },
        { label: "Dialog", href: `${prefix}/components/dialog` },
        { label: "Table", href: `${prefix}/components/table` },
        { label: "ColorInput", href: `${prefix}/components/color-input` },
      ],
    },
    {
      id: "ai",
      icon: <IconSparkles size={18} stroke={1.75} />,
      title: copy.domainAiTitle,
      description: copy.domainAiDesc,
      count: stats.aiCount,
      href: `${prefix}/components`,
      chips: [
        { label: "AI Conversation", href: `${prefix}/components/ai-conversation` },
        { label: "AI Prompt Input", href: `${prefix}/components/ai-prompt-input` },
        { label: "AI Tool", href: `${prefix}/components/ai-tool` },
        { label: "AI Reasoning", href: `${prefix}/components/ai-reasoning` },
        { label: "AI Artifact", href: `${prefix}/components/ai-artifact` },
      ],
    },
  ]

  return (
    <div className={styles.root} data-docs-home="">
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>
            <IconBox size={14} stroke={1.75} />
            {copy.eyebrow}
          </span>
          <p className={styles.headline}>{copy.headline}</p>
          <p className={styles.subline}>{copy.subline}</p>
          <div className={styles.ctaRow}>
            <Link className={styles.primaryCta} href={`${prefix}/blocks`}>
              <span>{copy.ctaBlocks}</span>
              <IconArrowRight size={15} stroke={2} />
            </Link>
            <Link className={styles.secondaryCta} href={`${prefix}/components`}>
              {copy.ctaComponents}
            </Link>
            <Link className={styles.secondaryCta} href={`${prefix}/getting-started/installation`}>
              {copy.ctaInstall}
            </Link>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.totalCount}</span>
            <span className={styles.statLabel}>{copy.statTotal}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.blockCount}</span>
            <span className={styles.statLabel}>{copy.statBlocks}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.uiCount}</span>
            <span className={styles.statLabel}>{copy.statUi}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{stats.aiCount}</span>
            <span className={styles.statLabel}>{copy.statAi}</span>
          </div>
        </div>
      </section>

      <section className={styles.tokenBand}>
        <div className={styles.tokenCopy}>
          <h3 className={styles.tokenTitle}>{copy.tokenTitle}</h3>
          <p className={styles.tokenDesc}>{copy.tokenDesc}</p>
          <fieldset className={styles.radiusSwitch} aria-label={copy.tokenTitle}>
            {RADIUS_PRESETS.map((preset) => (
              <Button
                key={preset.id}
                type="button"
                variant="plain"
                size="content"
                className={styles.radiusButton}
                data-active={radiusPreset === preset.id}
                aria-pressed={radiusPreset === preset.id}
                onClick={() => setRadiusPreset(preset.id)}
              >
                {locale === "en" ? preset.labelEn : preset.labelZh}
              </Button>
            ))}
          </fieldset>
        </div>

        <div className={styles.sampleStage} data-showcase-root="" data-home-radius={radiusPreset}>
          <div className={styles.sampleCard}>
            <div className={styles.sampleHeader}>
              <span className={styles.sampleTitle}>{copy.sampleTitle}</span>
              <Badge variant="secondary">{copy.sampleTag}</Badge>
            </div>
            <Input type="text" placeholder={copy.sampleInputPlaceholder} />
            <div className={styles.sampleActions}>
              <Button size="sm" variant="default" type="button">
                {copy.samplePrimary}
              </Button>
              <Button size="sm" variant="outline" type="button">
                {copy.sampleSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.domainsGrid}>
        {domains.map((domain) => (
          <div key={domain.id} className={styles.domainCard}>
            <div className={styles.domainTop}>
              <span className={styles.domainIcon}>{domain.icon}</span>
              <span className={styles.domainCount}>{domain.count}</span>
            </div>
            <h3 className={styles.domainTitle}>{domain.title}</h3>
            <p className={styles.domainDesc}>{domain.description}</p>
            <div className={styles.chipList}>
              {domain.chips.map((chip) => (
                <Link key={chip.label} href={chip.href} className={styles.chipLink}>
                  {chip.label}
                </Link>
              ))}
            </div>
            <Link href={domain.href} className={styles.domainFooter}>
              <span>{copy.viewAll}</span>
              <IconArrowRight size={14} stroke={2} />
            </Link>
          </div>
        ))}
      </section>
    </div>
  )
}
