import { IconAlertCircle, IconFile, IconX } from "@tabler/icons-react"
import { useState } from "react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/ui/attachment"
import type { LocalizedDemoProps } from "./types"

export function AttachmentOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const [showFailedFile, setShowFailedFile] = useState(true)

  return (
    <AttachmentGroup className="mx-auto w-full max-w-xl flex-wrap">
      <Attachment state="done">
        <AttachmentMedia>
          <IconFile aria-hidden />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>parcels.geojson</AttachmentTitle>
          <AttachmentDescription>24 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      {showFailedFile && (
        <Attachment state="error">
          <AttachmentMedia>
            <IconAlertCircle aria-hidden />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>survey.csv</AttachmentTitle>
            <AttachmentDescription>
              {isChinese ? "上传失败" : "Upload failed"}
            </AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction
              type="button"
              aria-label={isChinese ? "移除 survey.csv" : "Remove survey.csv"}
              onClick={() => {
                setShowFailedFile(false)
              }}
            >
              <IconX aria-hidden />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}
    </AttachmentGroup>
  )
}
