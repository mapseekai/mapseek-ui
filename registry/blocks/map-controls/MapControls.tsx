import { IconCurrentLocation, IconHome, IconMinus, IconPlus } from "@tabler/icons-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { MapControlsProps } from "./types"

function MapControlButton({
  label,
  onClick,
  divider = false,
  children,
}: {
  label: string
  onClick: () => void
  divider?: boolean
  children: ReactNode
}) {
  return (
    <span
      data-slot="map-control-item"
      className={cn("relative inline-flex", divider && "border-t border-border")}
    >
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              tone="muted"
              type="button"
              variant="ghost"
              size="icon"
              aria-label={label}
              onClick={onClick}
              className="size-8"
            >
              {children}
            </Button>
          }
        />
        <TooltipContent side="left">{label}</TooltipContent>
      </Tooltip>
    </span>
  )
}

/** Vertical zoom / locate / home cluster — a bottom-right map overlay. */
export function MapControls({
  onZoomIn,
  onZoomOut,
  onLocate,
  onHome,
  labels,
  className,
}: MapControlsProps) {
  return (
    <div
      data-slot="map-controls"
      className={cn(
        "flex flex-col overflow-hidden rounded-md border border-border bg-card shadow-xs",
        className,
      )}
    >
      <MapControlButton label={labels.zoomIn} onClick={onZoomIn}>
        <IconPlus size={14} stroke={1.5} />
      </MapControlButton>
      <MapControlButton label={labels.zoomOut} onClick={onZoomOut} divider>
        <IconMinus size={14} stroke={1.5} />
      </MapControlButton>
      {onLocate && (
        <MapControlButton label={labels.locate} onClick={onLocate} divider>
          <IconCurrentLocation size={14} stroke={1.5} />
        </MapControlButton>
      )}
      {onHome && (
        <MapControlButton label={labels.home} onClick={onHome} divider>
          <IconHome size={14} stroke={1.5} />
        </MapControlButton>
      )}
    </div>
  )
}
