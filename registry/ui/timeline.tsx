"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { createContext, useCallback, useContext, useState } from "react"

import { cn } from "@/registry/lib/utils"

type TimelineContextValue = {
  activeStep: number
  setActiveStep: (step: number) => void
}

const TimelineContext = createContext<TimelineContextValue | undefined>(undefined)

function useTimeline() {
  const context = useContext(TimelineContext)
  if (!context) {
    throw new Error("useTimeline must be used within a Timeline")
  }
  return context
}

interface TimelineProps extends useRender.ComponentProps<"div"> {
  defaultValue?: number
  value?: number
  onValueChange?: (value: number) => void
  orientation?: "horizontal" | "vertical"
}

function Timeline({
  defaultValue = 1,
  value,
  onValueChange,
  orientation = "vertical",
  className,
  render,
  children,
  ...props
}: TimelineProps) {
  const [activeStep, setInternalStep] = useState(defaultValue)

  const setActiveStep = useCallback(
    (step: number) => {
      if (value === undefined) {
        setInternalStep(step)
      }
      onValueChange?.(step)
    },
    [value, onValueChange],
  )

  const currentStep = value ?? activeStep

  const defaultProps = {
    className: cn(
      "group/timeline flex text-body-md data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
      className,
    ),
    "data-orientation": orientation,
    "data-slot": "timeline",
    children,
  }

  return (
    <TimelineContext.Provider value={{ activeStep: currentStep, setActiveStep }}>
      {useRender({
        defaultTagName: "div",
        render,
        props: mergeProps<"div">(defaultProps, props),
      })}
    </TimelineContext.Provider>
  )
}

function TimelineContent({
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("text-body-md text-muted-foreground", className),
    "data-slot": "timeline-content",
    children,
  }

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  })
}

type TimelineDateProps = useRender.ComponentProps<"time">

function TimelineDate({ className, render, children, ...props }: TimelineDateProps) {
  const defaultProps = {
    className: cn(
      "mb-0.5 block text-body-sm-medium text-muted-foreground tabular-nums group-data-[orientation=vertical]/timeline:max-sm:h-4",
      className,
    ),
    "data-slot": "timeline-date",
    children,
  }

  return useRender({
    defaultTagName: "time",
    render,
    props: mergeProps<"time">(defaultProps, props),
  })
}

function TimelineHeader({
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("flex flex-col gap-0.5", className),
    "data-slot": "timeline-header",
    children,
  }

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  })
}

const timelineIndicatorVariants = cva(
  "absolute z-[1] flex shrink-0 items-center justify-center rounded-full transition-colors motion-reduce:transition-none group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:start-0 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:top-0.5 group-data-[orientation=vertical]/timeline:-start-6 group-data-[orientation=vertical]/timeline:-translate-x-1/2 rtl:group-data-[orientation=vertical]/timeline:translate-x-1/2 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "size-4 border-2 border-border-strong bg-background text-muted-foreground group-data-[completed]/timeline-item:border-primary group-data-[completed]/timeline-item:text-primary [&_svg:not([class*='size-'])]:size-2.5",
        dot: "size-2.5 bg-border-strong group-data-[completed]/timeline-item:bg-primary",
        icon: "size-6 border border-border bg-background text-muted-foreground group-data-[completed]/timeline-item:border-primary group-data-[completed]/timeline-item:bg-primary group-data-[completed]/timeline-item:text-primary-foreground [&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

type TimelineIndicatorProps = useRender.ComponentProps<"div"> &
  VariantProps<typeof timelineIndicatorVariants>

function TimelineIndicator({
  className,
  variant = "default",
  children,
  render,
  ...props
}: TimelineIndicatorProps) {
  const defaultProps = {
    "aria-hidden": true,
    className: cn(timelineIndicatorVariants({ variant }), className),
    "data-slot": "timeline-indicator",
    "data-variant": variant,
    children,
  }

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  })
}

interface TimelineItemProps extends useRender.ComponentProps<"div"> {
  step: number
}

function TimelineItem({ step, className, render, children, ...props }: TimelineItemProps) {
  const { activeStep } = useTimeline()

  const defaultProps = {
    className: cn(
      "group/timeline-item relative flex flex-1 flex-col gap-0.5 has-[+[data-completed]]:**:data-[slot=timeline-separator]:bg-primary group-data-[orientation=horizontal]/timeline:mt-10 group-data-[orientation=horizontal]/timeline:not-last:pe-8 group-data-[orientation=vertical]/timeline:ms-9 group-data-[orientation=vertical]/timeline:not-last:pb-6",
      className,
    ),
    "data-completed": step <= activeStep ? "" : undefined,
    "data-slot": "timeline-item",
    children,
  }

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  })
}

function TimelineSeparator({
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"div">) {
  const defaultProps = {
    "aria-hidden": true,
    className: cn(
      "absolute self-start bg-border transition-colors motion-reduce:transition-none group-last/timeline-item:hidden group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:start-0 group-data-[orientation=horizontal]/timeline:h-0.5 group-data-[orientation=horizontal]/timeline:w-[calc(100%-1rem-0.25rem)] group-data-[orientation=horizontal]/timeline:translate-x-4.5 rtl:group-data-[orientation=horizontal]/timeline:-translate-x-4.5 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:top-0.5 group-data-[orientation=vertical]/timeline:-start-6 group-data-[orientation=vertical]/timeline:h-[calc(100%-1rem-0.25rem)] group-data-[orientation=vertical]/timeline:w-0.5 group-data-[orientation=vertical]/timeline:-translate-x-1/2 rtl:group-data-[orientation=vertical]/timeline:translate-x-1/2 group-data-[orientation=vertical]/timeline:translate-y-4.5",
      className,
    ),
    "data-slot": "timeline-separator",
    children,
  }

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  })
}

function TimelineTitle({ className, render, children, ...props }: useRender.ComponentProps<"h3">) {
  const defaultProps = {
    className: cn("text-body-md-medium text-foreground", className),
    "data-slot": "timeline-title",
    children,
  }

  return useRender({
    defaultTagName: "h3",
    render,
    props: mergeProps<"h3">(defaultProps, props),
  })
}

export {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
  timelineIndicatorVariants,
}
