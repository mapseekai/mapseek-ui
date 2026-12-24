import { IconCode } from "@tabler/icons-react"
import { useCallback, useId, useRef, useState } from "react"

import {
  Artifact,
  ArtifactAction,
  ArtifactActions,
  ArtifactClose,
  ArtifactContent,
  ArtifactDescription,
  ArtifactHeader,
  ArtifactTitle,
} from "@/registry/ai-elements/artifact"
import { Button } from "@/registry/ui/button"
import type { LocalizedDemoProps } from "./types"

const SURVEY_POINT = {
  type: "Feature",
  geometry: { type: "Point", coordinates: [116.405, 39.904] },
  properties: { id: "survey-01" },
}

export function AiArtifactOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const titleId = useId()
  const [open, setOpen] = useState(true)
  const [showGeoJson, setShowGeoJson] = useState(false)
  const shouldRestoreFocus = useRef(false)

  const focusTarget = useCallback((button: HTMLButtonElement | null) => {
    if (button && shouldRestoreFocus.current) {
      shouldRestoreFocus.current = false
      button.focus()
    }
  }, [])

  function handleOpenChange(nextOpen: boolean) {
    shouldRestoreFocus.current = true
    setOpen(nextOpen)
  }

  return (
    <div className="mx-auto flex w-full max-w-md justify-center">
      {open ? (
        <Artifact aria-labelledby={titleId} className="w-full">
          <ArtifactHeader>
            <div className="min-w-0">
              <ArtifactTitle id={titleId}>survey-point.geojson</ArtifactTitle>
              <ArtifactDescription>
                {isChinese ? "GeoJSON · 1 个要素" : "GeoJSON · 1 feature"}
              </ArtifactDescription>
            </div>
            <ArtifactActions>
              <ArtifactAction
                aria-pressed={showGeoJson}
                label={isChinese ? "显示 GeoJSON" : "Show GeoJSON"}
                onClick={() => setShowGeoJson(!showGeoJson)}
                variant={showGeoJson ? "outline" : "ghost"}
              >
                <IconCode aria-hidden />
              </ArtifactAction>
              <ArtifactClose
                label={isChinese ? "关闭产物" : "Close artifact"}
                onClick={() => handleOpenChange(false)}
                ref={focusTarget}
              />
            </ArtifactActions>
          </ArtifactHeader>
          <ArtifactContent className="max-h-56">
            {showGeoJson ? (
              <pre className="text-body-sm">
                <code>{JSON.stringify(SURVEY_POINT, null, 2)}</code>
              </pre>
            ) : (
              <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-2 text-body-md">
                <dt className="text-muted-foreground">{isChinese ? "标识" : "ID"}</dt>
                <dd>{SURVEY_POINT.properties.id}</dd>
                <dt className="text-muted-foreground">{isChinese ? "几何类型" : "Geometry"}</dt>
                <dd>{isChinese ? "点" : "Point"}</dd>
                <dt className="text-muted-foreground">{isChinese ? "坐标" : "Coordinates"}</dt>
                <dd className="tabular-nums">{SURVEY_POINT.geometry.coordinates.join(", ")}</dd>
              </dl>
            )}
          </ArtifactContent>
        </Artifact>
      ) : (
        <Button
          ref={focusTarget}
          type="button"
          variant="outline"
          onClick={() => handleOpenChange(true)}
        >
          {isChinese ? "打开产物" : "Open artifact"}
        </Button>
      )}
    </div>
  )
}
