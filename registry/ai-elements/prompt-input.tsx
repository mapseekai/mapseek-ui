"use client"

import { IconArrowUp, IconLoader2, IconPaperclip, IconPlayerStopFilled } from "@tabler/icons-react"
import {
  type ComponentProps,
  createContext,
  type FormEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/registry/ui/input-group"

import type { FileAttachmentData } from "./attachments"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
export type PromptInputStatus = "ready" | "submitted" | "streaming" | "error"
export type PromptInputMessage = { text: string; files: FileAttachmentData[] }
export type PromptInputError = {
  code: "max_files" | "max_file_size" | "accept" | "submit"
  message: string
  cause?: unknown
}

const defaultLabels = {
  message: "Message",
  chooseAttachments: "Choose attachments",
  addAttachments: "Add attachments",
  send: "Send message",
  stop: "Stop generation",
  generating: "Generating response",
  submitting: "Submitting message",
  unsupportedFile: "Some files have an unsupported type.",
  oversizedFile: "Some files exceed the size limit.",
  tooManyFiles: "The attachment limit was reached.",
  submitError: "Could not submit the prompt.",
}

export type PromptInputLabels = typeof defaultLabels

interface TextInputController {
  value: string
  setInput: (value: string) => void
  clear: () => void
}

const TextInputContext = createContext<TextInputController | null>(null)

export type PromptInputProviderProps = {
  children: ReactNode
  initialInput?: string
  value?: string
  onValueChange?: (value: string) => void
}

export function PromptInputProvider({
  children,
  initialInput = "",
  value,
  onValueChange,
}: PromptInputProviderProps) {
  const [localValue, setLocalValue] = useState(initialInput)

  function setInput(next: string) {
    if (value === undefined) setLocalValue(next)
    onValueChange?.(next)
  }

  return (
    <TextInputContext.Provider
      value={{ value: value ?? localValue, setInput, clear: () => setInput("") }}
    >
      {children}
    </TextInputContext.Provider>
  )
}

export function usePromptInputController() {
  const textInput = useContext(TextInputContext)
  if (!textInput) throw new Error("usePromptInputController requires a PromptInputProvider")
  return { textInput }
}

type DraftAttachment = FileAttachmentData & { id: string }
type PendingAttachment = DraftAttachment & { file: File }

interface PromptInputContextValue {
  files: DraftAttachment[]
  add: (files: Iterable<File>) => void
  remove: (id: string) => void
  clear: () => void
  openFileDialog: () => void
  status: PromptInputStatus
  isSubmitting: boolean
  noteTextChange: () => void
  labels: PromptInputLabels
}

const PromptInputContext = createContext<PromptInputContextValue | null>(null)

export function usePromptInputAttachments() {
  const context = useContext(PromptInputContext)
  if (!context) throw new Error("usePromptInputAttachments requires a PromptInput parent")
  return context
}

function acceptsFile(file: File, accept: string | undefined) {
  const rules = accept
    ?.toLowerCase()
    .split(",")
    .map((rule) => rule.trim())
    .filter(Boolean)
  if (!rules?.length) return true

  const mediaType = file.type.toLowerCase()
  const name = file.name.toLowerCase()
  return rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule)
    if (rule.endsWith("/*")) return mediaType.startsWith(rule.slice(0, -1))
    return mediaType === rule
  })
}

function readAttachment({
  file,
  type,
  mediaType,
  filename,
}: PendingAttachment): Promise<FileAttachmentData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error)
    reader.onabort = () => reject(new Error("File read aborted"))
    reader.onload = () => {
      if (typeof reader.result === "string")
        resolve({ type, mediaType, filename, url: reader.result })
      else reject(new Error("File could not be read"))
    }
    reader.readAsDataURL(file)
  })
}

function submitControl(form: HTMLFormElement) {
  const controls = Array.from(
    form.querySelectorAll<HTMLButtonElement>('[data-slot="prompt-input-submit"]'),
  )
  return (
    controls.find((button) => button.type === "submit" && !button.matches(":disabled")) ??
    controls[0]
  )
}

function isGenerating(status: PromptInputStatus | undefined) {
  return status === "submitted" || status === "streaming"
}

export type PromptInputProps = Omit<ComponentProps<"form">, "onSubmit" | "onError"> & {
  accept?: string
  maxFiles?: number
  maxFileSize?: number
  multiple?: boolean
  globalDrop?: boolean
  status?: PromptInputStatus
  labels?: Partial<PromptInputLabels>
  onError?: (error: PromptInputError) => void
  onSubmit: (message: PromptInputMessage, event: FormEvent<HTMLFormElement>) => void | Promise<void>
}

export function PromptInput({
  className,
  children,
  accept,
  maxFiles,
  maxFileSize = 10 * 1024 * 1024,
  multiple = true,
  globalDrop = false,
  status = "ready",
  labels: labelOverrides,
  onError,
  onSubmit,
  onDragOver,
  onDrop,
  ...props
}: PromptInputProps) {
  const textInput = useContext(TextInputContext)
  const fileInput = useRef<HTMLInputElement>(null)
  const id = useId()
  const nextAttachment = useRef(0)
  const textRevision = useRef(0)
  const pendingFiles = useRef<PendingAttachment[]>([])
  const submitting = useRef(false)
  const [files, setFiles] = useState<PendingAttachment[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<PromptInputError | null>(null)
  const labels = useMemo(() => ({ ...defaultLabels, ...labelOverrides }), [labelOverrides])

  const replaceFiles = useCallback((next: PendingAttachment[]) => {
    const remaining = new Set(next)
    for (const attachment of pendingFiles.current) {
      if (!remaining.has(attachment)) URL.revokeObjectURL(attachment.url)
    }
    pendingFiles.current = next
    setFiles(next)
  }, [])

  useEffect(
    () => () => {
      for (const attachment of pendingFiles.current) URL.revokeObjectURL(attachment.url)
      pendingFiles.current = []
    },
    [],
  )

  const reportError = useCallback(
    (failure: PromptInputError) => {
      setError(failure)
      onError?.(failure)
    },
    [onError],
  )

  const addFiles = useCallback(
    (incoming: Iterable<File>) => {
      let failure: PromptInputError | undefined
      const next = [...pendingFiles.current]
      const capacity = Math.min(maxFiles ?? Infinity, multiple ? Infinity : 1)
      for (const file of incoming) {
        if (!acceptsFile(file, accept)) {
          failure ??= { code: "accept", message: labels.unsupportedFile }
        } else if (maxFileSize !== undefined && file.size > maxFileSize) {
          failure ??= { code: "max_file_size", message: labels.oversizedFile }
        } else if (next.length >= capacity) {
          failure ??= { code: "max_files", message: labels.tooManyFiles }
        } else {
          next.push({
            id: `${id}-${nextAttachment.current++}`,
            type: "file",
            filename: file.name,
            mediaType: file.type || "application/octet-stream",
            file,
            url: URL.createObjectURL(file),
          })
        }
      }
      if (next.length > pendingFiles.current.length) replaceFiles(next)
      if (failure) reportError(failure)
      else setError(null)
    },
    [accept, id, labels, maxFiles, maxFileSize, multiple, replaceFiles, reportError],
  )

  useEffect(() => {
    if (!globalDrop) return
    function allowFileDrop(event: DragEvent) {
      if (event.dataTransfer?.types.includes("Files")) event.preventDefault()
    }
    function addDroppedFiles(event: DragEvent) {
      if (event.defaultPrevented || !event.dataTransfer?.files.length) return
      event.preventDefault()
      addFiles(event.dataTransfer.files)
    }
    document.addEventListener("dragover", allowFileDrop)
    document.addEventListener("drop", addDroppedFiles)
    return () => {
      document.removeEventListener("dragover", allowFileDrop)
      document.removeEventListener("drop", addDroppedFiles)
    }
  }, [addFiles, globalDrop])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const submitter = (event.nativeEvent as SubmitEvent).submitter
    const control = submitter instanceof HTMLButtonElement ? submitter : submitControl(form)
    if (
      submitting.current ||
      isGenerating(status) ||
      control?.matches(":disabled") ||
      control?.type === "button"
    )
      return

    const textarea = form.querySelector<HTMLTextAreaElement>(
      'textarea[data-prompt-input-textarea="true"]',
    )
    const text = textarea
      ? textarea.matches(":disabled")
        ? ""
        : textarea.value
      : (textInput?.value ?? "")
    const revision = textRevision.current
    const snapshot = pendingFiles.current
    if (!text.trim() && snapshot.length === 0) return

    submitting.current = true
    setIsSubmitting(true)
    setError(null)

    try {
      const messageFiles = snapshot.length ? await Promise.all(snapshot.map(readAttachment)) : []
      // React clears currentTarget when dispatch ends, before FileReader completes.
      const submitEvent: FormEvent<HTMLFormElement> = snapshot.length
        ? Object.create(event, { currentTarget: { value: form, enumerable: true } })
        : event
      await onSubmit({ text, files: messageFiles }, submitEvent)
      if (textRevision.current === revision && form.isConnected) {
        if (
          textarea?.form === form &&
          textarea.dataset.controlled !== "true" &&
          textarea.value === text &&
          !textarea.matches(":disabled")
        ) {
          if (textInput) textInput.clear()
          else textarea.value = ""
        } else if (!textarea && textInput && textInput.value === text) {
          textInput.clear()
        }
      }
      const submitted = new Set(snapshot)
      replaceFiles(pendingFiles.current.filter((entry) => !submitted.has(entry)))
    } catch (cause) {
      reportError({ code: "submit", message: labels.submitError, cause })
    } finally {
      submitting.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <PromptInputContext.Provider
      value={{
        files,
        add: addFiles,
        remove: (attachmentId) =>
          replaceFiles(pendingFiles.current.filter((file) => file.id !== attachmentId)),
        clear: () => replaceFiles([]),
        openFileDialog: () => fileInput.current?.click(),
        status,
        isSubmitting,
        labels,
        noteTextChange: () => {
          textRevision.current += 1
        },
      }}
    >
      <form
        aria-busy={isSubmitting || undefined}
        className={cn("min-w-0", className)}
        data-slot="prompt-input"
        {...props}
        onDragOver={(event) => {
          onDragOver?.(event)
          if (!event.defaultPrevented && event.dataTransfer.types.includes("Files")) {
            event.preventDefault()
            event.dataTransfer.dropEffect = "copy"
          }
        }}
        onDrop={(event) => {
          onDrop?.(event)
          if (event.defaultPrevented || !event.dataTransfer.files.length) return
          event.preventDefault()
          addFiles(event.dataTransfer.files)
        }}
        onSubmit={submit}
      >
        <input
          accept={accept}
          aria-label={labels.chooseAttachments}
          hidden
          multiple={multiple}
          ref={fileInput}
          type="file"
          onChange={(event) => {
            if (event.currentTarget.files) addFiles(event.currentTarget.files)
            event.currentTarget.value = ""
          }}
        />
        <InputGroup className="h-auto flex-col">
          {children}
          {error && (
            <p
              className="w-full border-t border-border px-2.5 py-1.5 text-body-sm text-destructive"
              role="alert"
            >
              {error.message}
            </p>
          )}
        </InputGroup>
      </form>
    </PromptInputContext.Provider>
  )
}

export type PromptInputTextareaProps = ComponentProps<typeof InputGroupTextarea>

export function PromptInputTextarea({
  className,
  name = "message",
  value,
  defaultValue,
  onChange,
  onKeyDown,
  onCompositionStart,
  onCompositionEnd,
  onPaste,
  ...props
}: PromptInputTextareaProps) {
  const context = useContext(PromptInputContext)
  const controller = useContext(TextInputContext)
  const composing = useRef(false)

  return (
    <InputGroupTextarea
      aria-label={context?.labels.message ?? defaultLabels.message}
      className={cn("max-h-48", className)}
      data-controlled={value !== undefined || undefined}
      data-prompt-input-textarea="true"
      defaultValue={value === undefined && !controller ? defaultValue : undefined}
      name={name}
      value={value ?? controller?.value}
      {...props}
      onChange={(event) => {
        context?.noteTextChange()
        if (value === undefined) controller?.setInput(event.currentTarget.value)
        onChange?.(event)
      }}
      onCompositionStart={(event) => {
        composing.current = true
        onCompositionStart?.(event)
      }}
      onCompositionEnd={(event) => {
        composing.current = false
        onCompositionEnd?.(event)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || composing.current || event.nativeEvent.isComposing) return

        if (event.key === "Backspace" && !event.currentTarget.value) {
          const lastFile = context?.files.at(-1)
          if (lastFile) {
            event.preventDefault()
            context?.remove(lastFile.id)
          }
        }

        if (event.key === "Enter" && !event.shiftKey) {
          const form = event.currentTarget.form
          if (!form) return
          event.preventDefault()
          const button = submitControl(form)
          if (button?.matches(":disabled") || button?.type === "button") return
          form.requestSubmit(button ?? undefined)
        }
      }}
      onPaste={(event) => {
        onPaste?.(event)
        if (!context || event.defaultPrevented) return
        const { files } = event.clipboardData
        if (files.length) {
          event.preventDefault()
          context.add(files)
        }
      }}
    />
  )
}

export type PromptInputBodyProps = ComponentProps<"div">
export type PromptInputHeaderProps = ComponentProps<"div">
export type PromptInputFooterProps = ComponentProps<"div">
export type PromptInputToolsProps = ComponentProps<"div">

export function PromptInputBody({ className, ...props }: PromptInputBodyProps) {
  return (
    <div className={cn("w-full min-w-0", className)} data-slot="prompt-input-body" {...props} />
  )
}

export function PromptInputHeader({ className, ...props }: PromptInputHeaderProps) {
  return <InputGroupAddon align="block-start" className={cn("flex-wrap", className)} {...props} />
}

export function PromptInputFooter({ className, ...props }: PromptInputFooterProps) {
  return (
    <InputGroupAddon align="block-end" className={cn("justify-between", className)} {...props} />
  )
}

export function PromptInputTools({ className, ...props }: PromptInputToolsProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      data-slot="prompt-input-tools"
      {...props}
    />
  )
}

export type PromptInputButtonProps = ComponentProps<typeof InputGroupButton>

export function PromptInputButton({ size = "icon-sm", ...props }: PromptInputButtonProps) {
  return <InputGroupButton size={size} type="button" variant="ghost" {...props} />
}

export type PromptInputAttachmentButtonProps = PromptInputButtonProps

export function PromptInputAttachmentButton({
  children,
  onClick,
  ...props
}: PromptInputAttachmentButtonProps) {
  const { labels, openFileDialog } = usePromptInputAttachments()
  return (
    <PromptInputButton
      aria-label={labels.addAttachments}
      data-slot="prompt-input-attachment-button"
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) openFileDialog()
      }}
    >
      {children ?? <IconPaperclip aria-hidden />}
    </PromptInputButton>
  )
}

export type PromptInputSubmitProps = ComponentProps<typeof Button> & {
  status?: PromptInputStatus
  onStop?: () => void
}

export function PromptInputSubmit({
  status,
  onStop,
  onClick,
  disabled,
  children,
  ...props
}: PromptInputSubmitProps) {
  const context = useContext(PromptInputContext)
  const labels = context?.labels ?? defaultLabels
  const generating = isGenerating(context?.status) || isGenerating(status)
  const canStop = generating && Boolean(onStop)
  const busy = generating || Boolean(context?.isSubmitting)
  const busyLabel = generating ? labels.generating : labels.submitting
  return (
    <Button
      aria-label={canStop ? labels.stop : busy ? busyLabel : labels.send}
      data-slot="prompt-input-submit"
      size="icon-sm"
      variant="default"
      {...props}
      disabled={disabled || (busy && !canStop)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || !canStop) return
        event.preventDefault()
        onStop?.()
      }}
      type={generating ? "button" : "submit"}
    >
      {children ??
        (canStop ? (
          <IconPlayerStopFilled aria-hidden />
        ) : busy ? (
          <IconLoader2 aria-hidden className="motion-safe:animate-spin" />
        ) : (
          <IconArrowUp aria-hidden />
        ))}
    </Button>
  )
}
