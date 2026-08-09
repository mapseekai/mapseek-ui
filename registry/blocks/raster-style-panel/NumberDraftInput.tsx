import { useEffect, useId, useRef, useState } from "react"
import { Field, FieldError } from "@/components/ui/field"
import { InputNumber } from "@/components/ui/input-number"

export type NumberDraftReporter = (key: string, valid: boolean | null) => void

export const RASTER_INPUT_NUMBER_CLASS =
  "[&_[data-slot=input-number-group]]:pe-14 [&_[data-slot=input-number-controls]]:absolute [&_[data-slot=input-number-controls]]:end-0 [&_[data-slot=input-number-controls]]:top-0"

export interface NumberDraftInputProps {
  id: string
  label: string
  value: number
  report?: NumberDraftReporter
  onValid: (value: number) => void
  validate?: (value: number) => boolean
  min?: number
  max?: number
  decrementLabel?: string
  incrementLabel?: string
  errorMessage: string
  disabled?: boolean
}

export function NumberDraftInput({
  id,
  label,
  value,
  report,
  onValid,
  validate = (next) => Number.isFinite(next),
  min,
  max,
  decrementLabel,
  incrementLabel,
  errorMessage,
  disabled,
}: NumberDraftInputProps) {
  const [draft, setDraft] = useState<number | null>(value)
  const [invalid, setInvalid] = useState(() => !Number.isFinite(value) || !validate(value))
  const errorId = `${useId()}-error`
  const reportRef = useRef(report)
  const validateRef = useRef(validate)
  const onValidRef = useRef(onValid)

  useEffect(() => {
    reportRef.current = report
    validateRef.current = validate
    onValidRef.current = onValid
  })

  useEffect(() => {
    setDraft(value)
    const valid = Number.isFinite(value) && validateRef.current(value)
    setInvalid(!valid)
    reportRef.current?.(id, valid)
    return () => reportRef.current?.(id, null)
  }, [id, value])

  return (
    <Field data-invalid={invalid || undefined} className="gap-1">
      <InputNumber
        allowOutOfRange
        aria-label={label}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        className={RASTER_INPUT_NUMBER_CLASS}
        decrementLabel={decrementLabel}
        disabled={disabled}
        incrementLabel={incrementLabel}
        max={max}
        min={min}
        step="any"
        value={draft}
        onValueChange={(next) => {
          setDraft(next)
          const valid = next !== null && Number.isFinite(next) && validateRef.current(next)
          setInvalid(!valid)
          reportRef.current?.(id, valid)
          if (valid) onValidRef.current(next)
        }}
      />
      {invalid ? <FieldError id={errorId}>{errorMessage}</FieldError> : null}
    </Field>
  )
}
