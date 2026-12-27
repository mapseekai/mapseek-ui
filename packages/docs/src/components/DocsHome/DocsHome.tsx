"use client"

import {
  IconArrowRight,
  IconBox,
  IconComponents,
  IconMap2,
  IconSparkles,
} from "@tabler/icons-react"
import Link from "next/link"
import { useMemo } from "react"
import { getRegistryDocItems } from "../RegistryItem/registry-data"
import styles from "./styles.module.css"

export type DocsHomeProps = {
  readonly locale: "en" | "zh-CN"
}

export function DocsHome({ locale }: DocsHomeProps) {
  const prefix = locale === "zh-CN" ? "/zh-CN" : ""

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
          eyebrow: "Mapseek UI · Spatial UI registry",
          headline: "Source-owned components for maps and spatial data apps.",
          subline:
            "UI primitives, GIS workbench blocks, and AI chat elements installed as source files through the shadcn registry.",
          ctaBlocks: "Browse GIS blocks",
          ctaComponents: "Browse primitives",
          ctaInstall: "Installation",
          statUi: "UI primitives",
          statBlocks: "GIS blocks",
          statAi: "AI & chat",
          statTotal: "Components",
          domainBlocksTitle: "GIS and spatial blocks",
          domainBlocksDesc:
            "Controlled panels for layer trees, raster styling, attribute tables, CRS selection, and pixel inspection.",
          domainUiTitle: "Core UI primitives",
          domainUiDesc:
            "Keyboard-accessible Base UI controls styled with semantic tokens for dense toolbars and forms.",
          domainAiTitle: "AI and chat elements",
          domainAiDesc:
            "Streaming Markdown, tool traces, reasoning blocks, sources, artifacts, and prompt inputs for map assistants.",
          viewAll: "View all",
        }
      : {
          eyebrow: "Mapseek UI · 空间界面组件库",
          headline: "面向地图与空间数据应用的源码组件库。",
          subline:
            "通过 shadcn registry 将基础控件、GIS 业务面板和 AI 对话组件作为源码安装到项目仓库中，由应用团队直接维护。",
          ctaBlocks: "浏览 GIS 业务组件",
          ctaComponents: "浏览基础组件",
          ctaInstall: "安装指南",
          statUi: "基础组件",
          statBlocks: "GIS 业务组件",
          statAi: "AI 与对话",
          statTotal: "组件总数",
          domainBlocksTitle: "GIS 与空间业务组件",
          domainBlocksDesc: "受控的图层面板、栅格样式面板、属性表、坐标系选择器与像元探测。",
          domainUiTitle: "基础 UI 组件",
          domainUiDesc: "支持键盘导航的 Base UI 控件，使用语义 token 适配高密度工具栏和表单。",
          domainAiTitle: "AI 与对话组件",
          domainAiDesc:
            "面向地图助手的流式 Markdown、工具调用轨迹、推理折叠、引用来源、成果面板与提示词输入。",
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
        { label: "RasterStylePanel", href: `${prefix}/blocks/raster-style-panel` },
        { label: "AttrTable", href: `${prefix}/blocks/attr-table` },
        { label: "MapControls", href: `${prefix}/blocks/map-controls` },
        { label: "StorageMeter", href: `${prefix}/blocks/storage-meter` },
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
