"use client"

import { IconMinus } from "@tabler/icons-react"
import { OTPInput, OTPInputContext } from "input-otp"
import * as React from "react"

import { cn } from "@/registry/lib/utils"

function InputOTP({
  className,
  containerClassName,
  value,
  defaultValue,
  onChange,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
    typeof defaultValue === "string" ? defaultValue : "",
  )
  const isControlled = value !== undefined
  const resolvedValue = isControlled
    ? value
    : defaultValue !== undefined
      ? uncontrolledValue
      : undefined
  const handleChange = React.useCallback(
    (nextValue: string) => {
      if (!isControlled && defaultValue !== undefined) {
        setUncontrolledValue(nextValue)
      }
      onChange?.(nextValue)
    },
    [defaultValue, isControlled, onChange],
  )

  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn("flex items-center gap-2 has-disabled:opacity-50", containerClassName)}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      onChange={handleChange}
      {...(resolvedValue !== undefined ? { value: resolvedValue } : {})}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center rounded-md has-aria-invalid:border-destructive has-aria-invalid:ring-(length:--focus-ring-width) has-aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-8 items-center justify-center border-y border-e border-input bg-input-surface font-mono text-body-lg tabular-nums transition-colors outline-none first:rounded-s-md first:border-s last:rounded-e-md aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-(length:--focus-ring-width) data-[active=true]:ring-ring/20 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:data-[active=true]:aria-invalid:ring-destructive/40 focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000 motion-reduce:animate-none" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      aria-hidden="true"
      className={cn(
        "flex items-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <IconMinus aria-hidden="true" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot }
