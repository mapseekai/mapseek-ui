import { useState } from "react"
import {
  Attachment,
  type AttachmentData,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from "@/registry/ai-elements/attachments"
import type { LocalizedDemoProps } from "./types"

const FILE: AttachmentData = {
  type: "file",
  filename: "survey-notes.txt",
  mediaType: "text/plain",
  url: "data:text/plain,Survey%20notes",
}

export function AiAttachmentsOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const [attached, setAttached] = useState(true)

  return (
    <div className="mx-auto w-full max-w-md">
      {attached ? (
        <Attachments aria-label={isChinese ? "附件" : "Attachments"} variant="list">
          <Attachment
            data={FILE}
            onRemove={() => {
              setAttached(false)
            }}
          >
            <AttachmentPreview />
            <AttachmentInfo showMediaType />
            <AttachmentRemove
              aria-label={isChinese ? "移除 survey-notes.txt" : "Remove survey-notes.txt"}
            />
          </Attachment>
        </Attachments>
      ) : (
        <p role="status" className="text-body-md text-muted-foreground">
          {isChinese ? "附件已移除。" : "Attachment removed."}
        </p>
      )}
    </div>
  )
}
