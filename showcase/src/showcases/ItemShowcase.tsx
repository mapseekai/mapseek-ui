import { Button } from "@registry/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@registry/ui/item"
import { IconMapPin } from "@tabler/icons-react"
import { useId, useState } from "react"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const DETAIL_LABELS = {
  "zh-CN": { close: "关闭", summary: "多边形几何 · MVT 瓦片" },
  en: { close: "Close", summary: "Polygon geometry · MVT tiles" },
}

export function ItemOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsId = useId()
  const detailLabels = DETAIL_LABELS[locale]

  return (
    <Section title="Compact resource row">
      <ItemGroup className="max-w-xl">
        <Item>
          <ItemMedia variant="icon">
            <IconMapPin />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Administrative boundaries</ItemTitle>
            <ItemDescription>Vector tile layer · EPSG:4326 · 2,847 features</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button
              variant="ghost"
              size="sm"
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              onClick={() => {
                setDetailsOpen((value) => !value)
              }}
            >
              {detailsOpen ? detailLabels.close : "Open"}
            </Button>
          </ItemActions>
          <ItemFooter id={detailsId} hidden={!detailsOpen}>
            <ItemDescription>{detailLabels.summary}</ItemDescription>
          </ItemFooter>
        </Item>
      </ItemGroup>
    </Section>
  )
}
