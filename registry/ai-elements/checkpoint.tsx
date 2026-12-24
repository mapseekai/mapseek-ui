"use client"

import { IconBookmark, type IconProps } from "@tabler/icons-react"
import type { ComponentProps, HTMLAttributes } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Separator } from "@/registry/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

export type CheckpointProps = HTMLAttributes<HTMLDivElement>

export const Checkpoint = ({ className, children, ...props }: CheckpointProps) => (
  <div
    data-slot="checkpoint"
    className={cn("flex items-center gap-1 overflow-hidden text-muted-foreground", className)}
    {...props}
  >
    {children}
    <Separator className="flex-1" />
  </div>
)

export type CheckpointIconProps = IconProps

export const CheckpointIcon = ({ className, children, ...props }: CheckpointIconProps) =>
  children ? (
    <span data-slot="checkpoint-icon" className="inline-flex shrink-0">
      {children}
    </span>
  ) : (
    <IconBookmark
      aria-hidden
      data-slot="checkpoint-icon"
      className={cn("size-4 shrink-0", className)}
      {...props}
    />
  )

export type CheckpointTriggerProps = ComponentProps<typeof Button> & {
  tooltip?: string
}

export const CheckpointTrigger = ({
  children,
  className,
  variant = "ghost",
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
