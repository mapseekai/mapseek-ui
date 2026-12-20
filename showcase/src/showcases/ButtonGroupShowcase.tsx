import { Button } from "@registry/ui/button"
import { ButtonGroup, ButtonGroupText } from "@registry/ui/button-group"
import { useState } from "react"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const MIN_SCALE_DENOMINATOR = 5_000
const MAX_SCALE_DENOMINATOR = 80_000

export function ButtonGroupOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [scaleDenominator, setScaleDenominator] = useState(20_000)

  return (
    <Section title="Grouped actions">
      <ButtonGroup>
        <Button
          variant="outline"
          size="sm"
          disabled={scaleDenominator === MIN_SCALE_DENOMINATOR}
          onClick={() => {
            setScaleDenominator((value) => Math.max(MIN_SCALE_DENOMINATOR, value / 2))
          }}
        >
          Zoom in
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={scaleDenominator === MAX_SCALE_DENOMINATOR}
          onClick={() => {
            setScaleDenominator((value) => Math.min(MAX_SCALE_DENOMINATOR, value * 2))
          }}
        >
          Zoom out
        </Button>
        <ButtonGroupText
          render={<output aria-label={locale === "en" ? "Map scale" : "地图比例尺"} />}
        >
          1:{scaleDenominator.toLocaleString(locale)}
        </ButtonGroupText>
      </ButtonGroup>
    </Section>
  )
}
