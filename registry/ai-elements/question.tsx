"use client"

import { type ComponentProps, type FormEvent, type ReactNode, useId, useState } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Textarea } from "@/registry/ui/textarea"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export interface QuestionValue {
  selectedValues: readonly string[]
  text: string
}

export interface QuestionResponse {
  selectedValues: readonly string[]
  text?: string
}

export interface QuestionOption {
  value: string
  label: ReactNode
  disabled?: boolean
}

export interface QuestionProps
  extends Omit<
    ComponentProps<"form">,
    "action" | "children" | "defaultValue" | "onSubmit" | "value"
  > {
  prompt: ReactNode
  description?: ReactNode
  options?: readonly QuestionOption[]
  selectionMode?: "single" | "multiple"
  textInput?: { label: ReactNode; placeholder?: string }
  defaultValue?: QuestionValue
  value?: QuestionValue
  onValueChange?: (value: QuestionValue) => void
  onSubmit: (response: QuestionResponse) => void
  disabled?: boolean
  pending?: boolean
  error?: ReactNode
  submitLabel?: string
  pendingLabel?: string
}

const EMPTY_VALUE: QuestionValue = { selectedValues: [], text: "" }

/** Collects a choice, several choices, or a free-text answer before submitting. */
export function Question({
  className,
  prompt,
  description,
  options = [],
  selectionMode = "single",
  textInput,
  defaultValue = EMPTY_VALUE,
  value: controlledValue,
  onValueChange,
  onSubmit,
  disabled = false,
  pending = false,
  error,
  submitLabel = "Submit",
  pendingLabel = "Submitting…",
  ...props
}: QuestionProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const value = controlledValue ?? internalValue
  const id = useId()
  const promptId = `${id}-prompt`
  const descriptionId = `${id}-description`
  const textId = `${id}-text`
  const availableValues = [...new Set(value.selectedValues)].filter((selectedValue) =>
    options.some((option) => option.value === selectedValue && !option.disabled),
  )
  const single = selectionMode === "single"
  const selectedValues = single ? availableValues.slice(0, 1) : availableValues
  const text = textInput ? value.text.trim() : ""
  const blocked = disabled || pending
  const hasAnswer = selectedValues.length > 0 || text.length > 0

  function updateValue(nextValue: QuestionValue) {
    if (controlledValue === undefined) {
      setInternalValue(nextValue)
    }
    onValueChange?.(nextValue)
  }

  function selectOption(optionValue: string, checked: boolean) {
    if (single) {
      updateValue({ ...value, selectedValues: [optionValue] })
      return
    }

    const nextSelection = checked
      ? [...value.selectedValues, optionValue]
      : value.selectedValues.filter((selectedValue) => selectedValue !== optionValue)
    updateValue({ ...value, selectedValues: nextSelection })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!blocked && hasAnswer) {
      onSubmit({ selectedValues, text: text || undefined })
    }
  }

  return (
    <form
      data-slot="question"
      className={cn(
        "grid min-w-0 gap-2 rounded-lg border border-border bg-card p-3 text-card-foreground",
        className,
      )}
      aria-labelledby={promptId}
      {...props}
      onSubmit={handleSubmit}
    >
      <fieldset
        aria-busy={pending || undefined}
        aria-describedby={description ? descriptionId : undefined}
        className="min-w-0"
        disabled={blocked}
      >
        <legend id={promptId} className="mb-2 w-full wrap-break-word text-body-md-medium">
          {prompt}
        </legend>
        <div className="grid gap-3">
          {description && (
            <div id={descriptionId} className="wrap-break-word text-body-sm text-muted-foreground">
              {description}
            </div>
          )}
          {options.length > 0 && (
            <div className="grid gap-1.5">
              {options.map((option) => (
                <label
                  className="flex min-w-0 cursor-pointer items-start gap-2 rounded-md border border-border px-2.5 py-1.5 text-body-md hover:bg-accent/50 has-checked:border-primary has-checked:bg-selection-bg has-checked:text-primary has-checked:hover:bg-selection-bg has-checked:hover:text-primary has-disabled:cursor-default has-disabled:opacity-60"
                  key={option.value}
                >
                  <input
                    checked={selectedValues.includes(option.value)}
                    className="mt-0.5 size-4 shrink-0 accent-primary outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20"
                    disabled={blocked || option.disabled}
                    name={id}
                    onChange={(event) => {
                      selectOption(option.value, event.currentTarget.checked)
                    }}
                    type={single ? "radio" : "checkbox"}
                    value={option.value}
                  />
                  <span className="min-w-0 wrap-break-word">{option.label}</span>
                </label>
              ))}
            </div>
          )}
          {textInput && (
            <div className="grid gap-1.5">
              <label className="text-body-md-medium" htmlFor={textId}>
                {textInput.label}
              </label>
              <Textarea
                disabled={blocked}
                id={textId}
                onChange={(event) => {
                  updateValue({ ...value, text: event.currentTarget.value })
                }}
                placeholder={textInput.placeholder}
                value={value.text}
              />
            </div>
          )}
          <div className="flex justify-end">
            <Button disabled={blocked || !hasAnswer} size="sm" type="submit">
              {pending ? pendingLabel : submitLabel}
            </Button>
          </div>
        </div>
      </fieldset>
      <p className="sr-only" role="status">
        {pending ? pendingLabel : ""}
      </p>
      {error && (
        <div className="wrap-break-word text-body-sm text-destructive" role="alert">
          {error}
        </div>
      )}
    </form>
  )
}
