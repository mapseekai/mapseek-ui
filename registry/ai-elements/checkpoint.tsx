"use client"

import { IconBookmark, type IconProps } from "@tabler/icons-react"
import type { ComponentProps } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Marker, MarkerContent, MarkerIcon } from "@/registry/ui/marker"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

export type CheckpointProps = ComponentProps<typeof Marker>

export const Checkpoint = ({
  className,
  children,
  variant = "separator",
  ...props
}: CheckpointProps) => (
  <Marker
    data-slot="checkpoint"
    variant={variant}
    className={cn("overflow-hidden", className)}
    {...props}
  >
    <MarkerContent>
      <span className="inline-flex items-center gap-2">{children}</span>
    </MarkerContent>
  </Marker>
)

export type CheckpointIconProps = IconProps

export const CheckpointIcon = ({ className, children, ...props }: CheckpointIconProps) => (
  <MarkerIcon data-slot="checkpoint-icon" className={cn("inline-flex items-center", className)}>
    {children ?? <IconBookmark aria-hidden {...props} />}
  </MarkerIcon>
)

export type CheckpointTriggerProps = ComponentProps<typeof Button> & {
  tooltip?: string
}

export const CheckpointTrigger = ({
  children,
  className,
  variant = "outline",
  size = "xs",
  tooltip,
  ...props
}: CheckpointTriggerProps) =>
  tooltip ? (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            data-slot="checkpoint-trigger"
            className={cn("shrink-0", className)}
            size={size}
            type="button"
            variant={variant}
            {...props}
          >
            {children}
          </Button>
        }
      />
      <TooltipContent align="start" side="bottom">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  ) : (
    <Button
      data-slot="checkpoint-trigger"
      className={cn("shrink-0", className)}
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      {children}
    </Button>
  )
