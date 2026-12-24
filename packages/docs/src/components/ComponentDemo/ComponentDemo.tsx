"use client"

import { Button } from "@registry/ui/button"
import { CopyButton } from "@registry/ui/copy-button"
import {
  IconCode,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDeviceTablet,
  IconEye,
  IconMaximize,
  IconRefresh,
  IconX,
} from "@tabler/icons-react"
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock"
import { useParams } from "next/navigation"
import { type ReactNode, useEffect, useState } from "react"
import { DemoErrorBoundary } from "./DemoErrorBoundary"
import styles from "./styles.module.css"

type ViewportMode = "full" | "tablet" | "mobile"
type StageRadius = "4" | "3" | "0"

export type ComponentDemoProps = {
  readonly title: string
  readonly description?: string
  readonly source: string
  readonly extras?: readonly string[]
  readonly children: ReactNode
  readonly minHeight?: number
}

const VIEWPORT_OPTIONS: readonly { readonly id: ViewportMode; readonly widthLabel: string }[] = [
  { id: "full", widthLabel: "100%" },
  { id: "tablet", widthLabel: "768px" },
  { id: "mobile", widthLabel: "390px" },
]

const RADIUS_OPTIONS: readonly { readonly id: StageRadius; readonly label: string }[] = [
  { id: "4", label: "4px" },
  { id: "3", label: "3px" },
  { id: "0", label: "0px" },
]

export function ComponentDemo({
  title,
  description,
  source,
  extras,
  children,
  minHeight = 200,
}: ComponentDemoProps) {
  const params = useParams()
  const segs = (params.slug as string[] | undefined) ?? []
  const locale = segs[0] === "en" ? "en" : "zh-CN"
  const [mounted, setMounted] = useState(false)
  const [revision, setRevision] = useState(0)
  const [sourceVisible, setSourceVisible] = useState(false)
  const [copyStatus, setCopyStatus] = useState<"copied" | "failed" | "idle">("idle")
  const [viewport, setViewport] = useState<ViewportMode>("full")
  const [stageRadius, setStageRadius] = useState<StageRadius>("4")
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!fullscreen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [fullscreen])

  const labels =
    locale === "zh-CN"
      ? {
          copy: "复制源码",
          copyDone: "已复制",
          copyFailed: "源码复制失败",
          copied: "源码已复制",
          closeFullscreen: "退出全屏",
          error: "示例无法渲染。",
          extraPrefix: "额外依赖",
          fullscreen: "全屏预览",
          hideSource: "隐藏源码",
          loading: "正在加载示例…",
          radiusLabel: "预览圆角",
          reset: "重置示例",
          resetCount: (count: number) => `重置次数：${count}`,
          showSource: "查看源码",
          viewportFull: "全宽视口",
          viewportMobile: "移动端视口 (390px)",
          viewportTablet: "平板视口 (768px)",
        }
      : {
          copy: "Copy source",
          copyDone: "Copied",
          copyFailed: "Source copy failed",
          copied: "Source copied",
          closeFullscreen: "Exit fullscreen",
          error: "The example could not be rendered.",
          extraPrefix: "Also requires",
          fullscreen: "Fullscreen preview",
          hideSource: "Hide source",
          loading: "Loading example…",
          radiusLabel: "Preview radius",
          reset: "Reset example",
          resetCount: (count: number) => `Reset count: ${count}`,
          showSource: "Show source",
          viewportFull: "Full viewport",
          viewportMobile: "Mobile viewport (390px)",
          viewportTablet: "Tablet viewport (768px)",
        }

  const viewportLabel = (mode: ViewportMode) => {
    if (mode === "tablet") return labels.viewportTablet
    if (mode === "mobile") return labels.viewportMobile
    return labels.viewportFull
  }

  const viewportIcon = (mode: ViewportMode) => {
    if (mode === "tablet") return <IconDeviceTablet size={14} stroke={1.75} />
    if (mode === "mobile") return <IconDeviceMobile size={14} stroke={1.75} />
    return <IconDeviceDesktop size={14} stroke={1.75} />
  }

  const renderStageControls = (isFullscreen: boolean) => (
    <div className={styles.stageControls}>
      <fieldset
        className={styles.segmentGroup}
        aria-label={locale === "zh-CN" ? "预览视口" : "Viewport"}
      >
        {VIEWPORT_OPTIONS.map((option) => (
          <Button
            key={option.id}
            type="button"
            variant="plain"
            size="content"
            className={styles.segmentButton}
            data-active={viewport === option.id}
            aria-label={viewportLabel(option.id)}
            aria-pressed={viewport === option.id}
            title={viewportLabel(option.id)}
            onClick={() => setViewport(option.id)}
          >
            {viewportIcon(option.id)}
            <span className={styles.segmentText}>{option.widthLabel}</span>
          </Button>
        ))}
      </fieldset>

      <fieldset className={styles.segmentGroup} aria-label={labels.radiusLabel}>
        {RADIUS_OPTIONS.map((option) => (
          <Button
            key={option.id}
            type="button"
            variant="plain"
            size="content"
            className={styles.segmentButton}
            data-active={stageRadius === option.id}
            aria-label={`${labels.radiusLabel} ${option.label}`}
            aria-pressed={stageRadius === option.id}
            title={`${labels.radiusLabel} ${option.label}`}
            onClick={() => setStageRadius(option.id)}
          >
            <span className={styles.monoLabel}>{option.label}</span>
          </Button>
        ))}
      </fieldset>

      {isFullscreen ? (
        <Button
          type="button"
          variant="plain"
          size="content"
          className={styles.iconToggle}
          aria-label={labels.closeFullscreen}
          title={labels.closeFullscreen}
          onClick={() => setFullscreen(false)}
        >
          <IconX size={15} stroke={1.75} />
        </Button>
      ) : (
        <Button
          type="button"
          variant="plain"
          size="content"
          className={styles.iconToggle}
          aria-label={labels.fullscreen}
          title={labels.fullscreen}
          onClick={() => setFullscreen(true)}
        >
          <IconMaximize size={14} stroke={1.75} />
        </Button>
      )}
    </div>
  )

  const renderPreviewContent = () =>
    mounted ? (
      <DemoErrorBoundary
        key={revision}
        fallback={
          <p className={styles.error} role="alert">
            {labels.error}
          </p>
        }
      >
        <div key={revision}>{children}</div>
      </DemoErrorBoundary>
    ) : (
      <p className={styles.status}>{labels.loading}</p>
    )

  return (
    <section className={styles.demo} aria-label={title} data-component-demo="">
      <header className={styles.header}>
        <div className={styles.headingBlock}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{title}</h3>
            {extras?.length ? (
              <span className={styles.extrasBadge}>
                {labels.extraPrefix}: <code>{extras.join(", ")}</code>
              </span>
            ) : null}
          </div>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>

        <div className={styles.actions}>
          <Button
            className={styles.action}
            size="default"
            variant="outline"
            type="button"
            aria-expanded={sourceVisible}
            data-demo-action="source"
            onClick={() => setSourceVisible((visible) => !visible)}
          >
            {sourceVisible ? (
              <IconEye size={14} data-icon="inline-start" />
            ) : (
              <IconCode size={14} data-icon="inline-start" />
            )}
            {sourceVisible ? labels.hideSource : labels.showSource}
          </Button>
          <CopyButton
            className={styles.action}
            content={source}
            copiedLabel={labels.copyDone}
            data-demo-action="copy"
            label={labels.copy}
            onCopiedChange={(copied) => setCopyStatus(copied ? "copied" : "idle")}
            onCopyError={() => setCopyStatus("failed")}
            textSize="default"
            variant="text"
          />
          <Button
            className={styles.action}
            size="default"
            variant="outline"
            type="button"
            data-demo-action="reset"
            onClick={() => setRevision((value) => value + 1)}
          >
            <IconRefresh size={14} data-icon="inline-start" />
            {labels.reset}
          </Button>
        </div>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.toolbarMeta}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>{viewportLabel(viewport)}</span>
          <span aria-hidden="true">·</span>
          <span>R:{stageRadius}px</span>
        </div>
        {renderStageControls(false)}
      </div>

      {fullscreen ? (
        <div className={styles.fullscreenPlaceholder}>
          <span>{labels.fullscreen}</span>
        </div>
      ) : (
        <div
          className={styles.preview}
          data-showcase-root=""
          data-viewport={viewport}
          data-stage-radius={stageRadius}
          style={{ minHeight }}
        >
          {renderPreviewContent()}
        </div>
      )}

      {sourceVisible ? (
        <DynamicCodeBlock
          code={source}
          lang="tsx"
          codeblock={{
            allowCopy: false,
            className: styles.source,
            viewportProps: { className: styles.sourceViewport },
          }}
        />
      ) : null}

      <p
        className={styles.liveStatus}
        data-copy-status={copyStatus}
        data-reset-revision={revision}
        aria-live="polite"
      >
        {copyStatus === "copied" ? labels.copied : null}
        {copyStatus === "failed" ? labels.copyFailed : null}
        {revision > 0 ? ` ${labels.resetCount(revision)}` : null}
      </p>

      {fullscreen ? (
        <div
          className={styles.fullscreenBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <Button
            type="button"
            variant="plain"
            size="content"
            className={styles.fullscreenScrim}
            aria-label={labels.closeFullscreen}
            onClick={() => setFullscreen(false)}
          />
          <div className={styles.fullscreenDialog}>
            <div className={styles.fullscreenHeader}>
              <div className={styles.headingBlock}>
                <h3 className={styles.title}>{title}</h3>
                {description ? <p className={styles.description}>{description}</p> : null}
              </div>
              <div className={styles.fullscreenActions}>
                {renderStageControls(true)}
                <Button
                  size="default"
                  variant="outline"
                  type="button"
                  onClick={() => setRevision((value) => value + 1)}
                >
                  <IconRefresh size={14} data-icon="inline-start" />
                  {labels.reset}
                </Button>
              </div>
            </div>
            <div
              className={`${styles.preview} ${styles.fullscreenPreview}`}
              data-showcase-root=""
              data-viewport={viewport}
              data-stage-radius={stageRadius}
            >
              {renderPreviewContent()}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
