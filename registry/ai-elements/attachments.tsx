"use client"

import {
  IconFileText,
  IconGlobe,
  IconMusic,
  IconPaperclip,
  IconPhoto,
  IconVideo,
  IconX,
} from "@tabler/icons-react"
import { type ComponentProps, createContext, type HTMLAttributes, useContext } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"

// Adapted by Mapseek from Vercel AI Elements (Apache-2.0).
export type FileAttachmentData = {
  type: "file"
  id?: string
  url: string
  mediaType: string
  filename?: string
}

export type SourceDocumentAttachmentData = {
  type: "source-document"
  id?: string
  sourceId?: string
  title: string
  mediaType: string
  filename?: string
}

export type AttachmentData = FileAttachmentData | SourceDocumentAttachmentData
export type AttachmentVariant = "grid" | "inline" | "list"
export type AttachmentMediaCategory =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "source"
  | "unknown"

const mediaIcons = {
  audio: IconMusic,
  document: IconFileText,
  image: IconPhoto,
  source: IconGlobe,
  unknown: IconPaperclip,
  video: IconVideo,
}

export function getMediaCategory(data: AttachmentData): AttachmentMediaCategory {
  if (data.type === "source-document") return "source"
  const topLevelMediaType = data.mediaType.toLowerCase().split("/")[0]
  switch (topLevelMediaType) {
    case "image":
    case "audio":
    case "video":
      return topLevelMediaType
    case "application":
    case "text":
      return "document"
    default:
      return "unknown"
  }
}

export interface AttachmentLabels {
  source?: string
  image?: string
  attachment?: string
}

export function getAttachmentLabel(data: AttachmentData, labels?: AttachmentLabels) {
  if (data.type === "source-document")
    return data.title || data.filename || labels?.source || "Source"
  return (
    data.filename ||
    (getMediaCategory(data) === "image"
      ? (labels?.image ?? "Image")
      : (labels?.attachment ?? "Attachment"))
  )
}

const AttachmentsContext = createContext<AttachmentVariant | null>(null)
const AttachmentsLabelsContext = createContext<AttachmentLabels | undefined>(undefined)
const AttachmentContext = createContext<{
  data: AttachmentData
  mediaCategory: AttachmentMediaCategory
  variant: AttachmentVariant
  labels?: AttachmentLabels
  onRemove?: () => void
} | null>(null)

export function useAttachmentContext() {
  const context = useContext(AttachmentContext)
  if (!context) throw new Error("Attachment components require an Attachment parent")
  return context
}

export type AttachmentsProps = ComponentProps<"ul"> & {
  variant?: AttachmentVariant
  labels?: AttachmentLabels
}

export function Attachments({
  className,
  children,
  variant = "inline",
  labels,
  ...props
}: AttachmentsProps) {
  return (
    <AttachmentsContext.Provider value={variant}>
      <AttachmentsLabelsContext.Provider value={labels}>
        <ul
          aria-label="Attachments"
          className={cn(
            "flex gap-1.5",
            variant === "list" ? "flex-col" : "flex-wrap items-start",
            className,
          )}
          data-slot="attachments"
          data-variant={variant}
          {...props}
        >
          {children}
        </ul>
      </AttachmentsLabelsContext.Provider>
    </AttachmentsContext.Provider>
  )
}

export type AttachmentProps = HTMLAttributes<HTMLElement> & {
  data: AttachmentData
  labels?: AttachmentLabels
  onRemove?: () => void
}

export function Attachment({
  className,
  data,
  labels: labelsProp,
  onRemove,
  children,
  ...props
}: AttachmentProps) {
  const listVariant = useContext(AttachmentsContext)
  const listLabels = useContext(AttachmentsLabelsContext)
  const variant = listVariant ?? "inline"
  const labels = labelsProp ?? listLabels
  const mediaCategory = getMediaCategory(data)
  const Element = listVariant ? "li" : "div"

  return (
    <AttachmentContext.Provider value={{ data, mediaCategory, variant, labels, onRemove }}>
      <Element
        className={cn(
          "relative flex min-w-0 max-w-full gap-1.5 rounded-md border border-border bg-card text-body-sm",
          variant === "grid" && "w-24 flex-col items-stretch p-1",
          variant === "inline" && "min-h-7 items-center px-1.5 py-0.5",
          variant === "list" && "w-full items-center p-2",
          className,
        )}
        data-slot="attachment"
        data-variant={variant}
        {...props}
      >
        {children}
      </Element>
    </AttachmentContext.Provider>
  )
}

export type AttachmentPreviewProps = ComponentProps<"div">

export function AttachmentPreview({ className, children, ...props }: AttachmentPreviewProps) {
  const { data, mediaCategory, variant, labels } = useAttachmentContext()
  const Icon = mediaIcons[mediaCategory]
  const image = data.type === "file" && mediaCategory === "image" && data.url
  const size = variant === "grid" ? 88 : variant === "list" ? 28 : 20
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden rounded-sm bg-muted text-muted-foreground",
        variant === "grid" && "aspect-square",
        variant === "list" && "size-7",
        variant === "inline" && "size-5",
        className,
      )}
      data-slot="attachment-preview"
      {...props}
    >
      {children ??
        (image ? (
          <img
            alt={getAttachmentLabel(data, labels)}
            className="size-full object-cover"
            height={size}
            src={image}
            width={size}
          />
        ) : (
          <Icon aria-hidden className="size-3.5" />
        ))}
    </div>
  )
}

export type AttachmentInfoProps = ComponentProps<"div"> & { showMediaType?: boolean }

export function AttachmentInfo({
  className,
  children,
  showMediaType = false,
  ...props
}: AttachmentInfoProps) {
  const { data, labels } = useAttachmentContext()
  const label = getAttachmentLabel(data, labels)

  return (
    <div className={cn("min-w-0 flex-1", className)} data-slot="attachment-info" {...props}>
      {children ?? (
        <>
          <div className="truncate" title={label}>
            {label}
          </div>
          {showMediaType && data.mediaType && (
            <div className="truncate text-muted-foreground">{data.mediaType}</div>
          )}
        </>
      )}
    </div>
  )
}

export type AttachmentRemoveProps = ComponentProps<typeof Button> & { label?: string }

export function AttachmentRemove({
  className,
  children,
  onClick,
  label,
  ...props
}: AttachmentRemoveProps) {
  const { data, onRemove, variant } = useAttachmentContext()
  if (!onRemove && !onClick) return null

  return (
    <Button
      aria-label={label ?? `Remove ${getAttachmentLabel(data)}`}
      className={(state) =>
        cn(
          variant === "grid" && "absolute end-1 top-1",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="attachment-remove"
      size="icon-xs"
      type="button"
      variant={variant === "grid" ? "outline" : "ghost"}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          event.stopPropagation()
          onRemove?.()
        }
      }}
    >
      {children ?? <IconX aria-hidden />}
    </Button>
  )
}
