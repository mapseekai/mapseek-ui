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
import {
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  Attachment as UiAttachment,
} from "@/registry/ui/attachment"
import type { Button } from "@/registry/ui/button"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).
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
            "m-0 flex list-none gap-1.5 p-0",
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

export type AttachmentProps = HTMLAttributes<HTMLDivElement> & {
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
  const uiSize = variant === "list" ? "default" : variant === "grid" ? "sm" : "xs"
  const uiOrientation = variant === "grid" ? "vertical" : "horizontal"

  const attachment = (
    <UiAttachment
      orientation={uiOrientation}
      size={uiSize}
      className={cn(variant === "list" && "w-full", className)}
      data-variant={variant}
      {...props}
    >
      {children}
    </UiAttachment>
  )

  return (
    <AttachmentContext.Provider value={{ data, mediaCategory, variant, labels, onRemove }}>
      {listVariant ? (
        <li className="m-0 flex min-w-0 max-w-full list-none">{attachment}</li>
      ) : (
        attachment
      )}
    </AttachmentContext.Provider>
  )
}

export type AttachmentPreviewProps = ComponentProps<"div">

export function AttachmentPreview({ className, children, ...props }: AttachmentPreviewProps) {
  const { data, mediaCategory, variant, labels } = useAttachmentContext()
  const Icon = mediaIcons[mediaCategory]
  const image = data.type === "file" && mediaCategory === "image" && data.url
  const size = variant === "grid" ? 88 : variant === "list" ? 40 : 28

  return (
    <AttachmentMedia variant={image ? "image" : "icon"} className={className} {...props}>
      {children ??
        (image ? (
          <img alt={getAttachmentLabel(data, labels)} height={size} src={image} width={size} />
        ) : (
          <Icon aria-hidden />
        ))}
    </AttachmentMedia>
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
    <AttachmentContent className={className} {...props}>
      {children ?? (
        <>
          <AttachmentTitle title={label}>{label}</AttachmentTitle>
          {showMediaType && data.mediaType && (
            <AttachmentDescription>{data.mediaType}</AttachmentDescription>
          )}
        </>
      )}
    </AttachmentContent>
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

  const action = (
    <AttachmentAction
      aria-label={label ?? `Remove ${getAttachmentLabel(data)}`}
      className={(state) =>
        cn(
          variant === "grid" && "absolute end-1 top-1",
          typeof className === "function" ? className(state) : className,
        )
      }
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
    </AttachmentAction>
  )

  return variant === "grid" ? action : <AttachmentActions>{action}</AttachmentActions>
}
