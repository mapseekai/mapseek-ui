import { NumberField } from "@base-ui/react/number-field"
import { IconMinus, IconPlus } from "@tabler/icons-react"
import type * as React from "react"

import { cn } from "@/registry/lib/utils"

type InputNumberControls = "auto" | "inline" | "compact" | "stacked" | "none"

type InputNumberInputProps = Pick<
  React.ComponentProps<"input">,
  | "aria-label"
  | "aria-labelledby"
  | "aria-describedby"
  | "aria-invalid"
  | "autoComplete"
  | "autoFocus"
  | "placeholder"
>

type InputNumberProps = Omit<NumberField.Root.Props, "className"> &
  InputNumberInputProps & {
    className?: string
    unit?: React.ReactNode
    reserveControls?: boolean
    controls?: InputNumberControls
    decrementLabel?: string
    incrementLabel?: string
  }

function InputNumber({
  reserveControls = false,
  controls = "auto",
  className,
  unit,
  step = 1,
  decrementLabel = "Decrease value",
  incrementLabel = "Increase value",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  autoComplete,
  autoFocus,
  placeholder,
  ...props
}: InputNumberProps) {
  const hasUnit = unit !== undefined && unit !== null
  const showControls = controls !== "none"
  const buttonBase =
    "flex cursor-pointer items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-accent/50 hover:text-foreground focus-visible:bg-accent/50 focus-visible:text-foreground focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
  const decrementSize =
    controls === "inline"
      ? "w-7 [&_svg:not([class*='size-'])]:size-3.5"
      : controls === "compact"
        ? "w-5 [&_svg:not([class*='size-'])]:size-3"
        : controls === "stacked"
          ? "w-full flex-1 border-t border-input [&_svg:not([class*='size-'])]:size-2.5"
          : "w-full flex-1 border-t border-input [&_svg:not([class*='size-'])]:size-2.5 @[84px]/input-number:h-full @[84px]/input-number:w-5 @[84px]/input-number:flex-none @[84px]/input-number:border-t-0 @[84px]/input-number:[&_svg:not([class*='size-'])]:size-3 @[140px]/input-number:w-7 @[140px]/input-number:[&_svg:not([class*='size-'])]:size-3.5"
  const incrementSize =
    controls === "inline"
      ? "w-7 border-s border-input [&_svg:not([class*='size-'])]:size-3.5"
      : controls === "compact"
        ? "w-5 border-s border-input [&_svg:not([class*='size-'])]:size-3"
        : controls === "stacked"
          ? "w-full flex-1 [&_svg:not([class*='size-'])]:size-2.5"
          : "w-full flex-1 [&_svg:not([class*='size-'])]:size-2.5 @[84px]/input-number:h-full @[84px]/input-number:w-5 @[84px]/input-number:flex-none @[84px]/input-number:border-s @[84px]/input-number:border-input @[84px]/input-number:[&_svg:not([class*='size-'])]:size-3 @[140px]/input-number:w-7 @[140px]/input-number:[&_svg:not([class*='size-'])]:size-3.5"

  return (
    <NumberField.Root
      data-slot="input-number"
      data-step={step}
      data-controls={controls}
      step={step}
      className={cn(
        "group/input-number @container/input-number w-full",
        reserveControls &&
          showControls &&
          "[&_[data-slot=input-number-controls]]:absolute [&_[data-slot=input-number-controls]]:end-0 [&_[data-slot=input-number-controls]]:top-0",
        className,
      )}
      {...props}
    >
      <NumberField.Group
        data-slot="input-number-group"
        className={cn(
          "relative flex h-8 w-full min-w-0 items-center rounded-md border border-input bg-input-surface transition-colors outline-none has-[[data-slot=input-number-input]:focus-visible]:border-ring has-[[data-slot=input-number-input]:focus-visible]:ring-(length:--focus-ring-width) has-[[data-slot=input-number-input]:focus-visible]:ring-ring/20 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-(length:--focus-ring-width) has-[[aria-invalid=true]]:ring-destructive/20 data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80 dark:has-[[aria-invalid=true]]:ring-destructive/40",
          reserveControls && !hasUnit && controls === "inline" && "pe-14",
          reserveControls && !hasUnit && controls === "compact" && "pe-10",
          reserveControls && !hasUnit && controls === "stacked" && "pe-5",
          reserveControls &&
            !hasUnit &&
            controls === "auto" &&
            "pe-5 @[84px]/input-number:pe-10 @[140px]/input-number:pe-14",
        )}
      >
        <NumberField.Input
          data-slot="input-number-input"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          placeholder={placeholder}
          className={cn(
            "h-full min-w-0 flex-1 bg-transparent py-1 text-body-md tabular-nums outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed",
            controls === "inline"
              ? "px-2.5"
              : controls === "compact" || controls === "stacked" || controls === "none"
                ? "px-1.5"
                : "px-1.5 @[140px]/input-number:px-2.5",
          )}
        />

        {hasUnit && (
          <span
            data-slot="input-number-unit"
            className={cn(
              "pointer-events-none flex h-full shrink-0 items-center justify-end ps-1 pe-2 text-body-md text-muted-foreground",
              controls === "inline" && "pe-2.5",
              controls === "auto" && "@[140px]/input-number:pe-2.5",
              reserveControls && controls === "inline" && "min-w-14",
              reserveControls && controls === "compact" && "min-w-10",
              reserveControls && controls === "stacked" && "min-w-5",
              reserveControls &&
                controls === "auto" &&
                "min-w-5 @[84px]/input-number:min-w-10 @[140px]/input-number:min-w-14",
              controls === "none"
                ? "group-focus-within/input-number:hidden"
                : reserveControls
                  ? "group-focus-within/input-number:invisible"
                  : "group-focus-within/input-number:hidden",
            )}
          >
            {unit}
          </span>
        )}

        {showControls && (
          <span
            data-slot="input-number-controls"
            className={cn(
              "hidden h-full shrink-0 items-stretch overflow-hidden rounded-e-[inherit] border-s border-input group-focus-within/input-number:flex",
              controls === "inline" && "w-14 flex-row",
              controls === "compact" && "w-10 flex-row",
              controls === "stacked" && "w-5 flex-col-reverse",
              controls === "auto" &&
                "w-5 flex-col-reverse @[84px]/input-number:w-10 @[84px]/input-number:flex-row @[140px]/input-number:w-14",
            )}
          >
            <NumberField.Decrement
              aria-label={decrementLabel}
              className={cn(buttonBase, decrementSize)}
            >
              <IconMinus />
            </NumberField.Decrement>
            <NumberField.Increment
              aria-label={incrementLabel}
              className={cn(buttonBase, incrementSize)}
            >
              <IconPlus />
            </NumberField.Increment>
          </span>
        )}
      </NumberField.Group>
    </NumberField.Root>
  )
}

export type { InputNumberControls, InputNumberProps }
export { InputNumber }
