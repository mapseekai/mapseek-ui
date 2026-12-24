import { Button } from "@registry/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@registry/ui/dialog"
import { Field, FieldGroup } from "@registry/ui/field"
import { Input } from "@registry/ui/input"
import { Label } from "@registry/ui/label"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basic: {
      openDialog: "打开对话框",
      editProfile: "编辑资料",
      editDesc: "在这里修改你的个人资料，完成后点击保存。",
      name: "姓名",
      username: "用户名",
      cancel: "取消",
      saveChanges: "保存修改",
      share: "分享链接",
      shareDesc: "任何拥有此链接的人都可以查看内容。",
      link: "链接",
      close: "关闭",
      controlledTrigger: "受控打开",
      controlledTitle: "无关闭按钮",
      controlledDesc: "此对话框隐藏了右上角关闭按钮，通过底部按钮或 Escape 关闭。",
      controlledState: (open: boolean) => `受控状态：${open ? "已打开" : "已关闭"}`,
    },
    confirmation: {
      trigger: "未保存的修改",
      title: "未保存的修改",
      description: "是否保存当前更改？此示例展示取消、放弃与保存并继续三种结果。",
      cancel: "取消",
      discard: "放弃修改",
      save: "保存并继续",
      statusLabel: "最近选择",
      idle: "尚未选择",
      canceled: "已取消",
      discarded: "已放弃修改",
      saved: "已保存并继续",
    },
    longContent: {
      trigger: "固定底部长内容",
      title: "固定底部",
      description: "当内容过长时，正文区域独立滚动，底部操作栏保持可见。",
      paragraph:
        "这是一段用于演示对话框正文滚动行为的示例文案。正文区域使用独立滚动容器，避免对话框超出视口高度并保持标题与底部按钮随时可用。",
      close: "关闭",
      apply: "应用",
    },
  },
  en: {
    basic: {
      openDialog: "Open Dialog",
      editProfile: "Edit profile",
      editDesc: "Make changes to your profile here. Click save when you're done.",
      name: "Name",
      username: "Username",
      cancel: "Cancel",
      saveChanges: "Save changes",
      share: "Share",
      shareDesc: "Anyone who has this link will be able to view this.",
      link: "Link",
      close: "Close",
      controlledTrigger: "No Close Button",
      controlledTitle: "No Close Button",
      controlledDesc:
        "This dialog doesn't have a close button in the top-right corner. Use the footer action or Escape to close.",
      controlledState: (open: boolean) => `Controlled state: ${open ? "Open" : "Closed"}`,
    },
    confirmation: {
      trigger: "Unsaved changes",
      title: "Unsaved changes",
      description:
        "Save the current changes? This flow keeps cancel, discard, and save-and-continue outcomes.",
      cancel: "Cancel",
      discard: "Discard changes",
      save: "Save and continue",
      statusLabel: "Last choice",
      idle: "No choice yet",
      canceled: "Canceled",
      discarded: "Discarded changes",
      saved: "Saved and continued",
    },
    longContent: {
      trigger: "Sticky Footer",
      title: "Sticky Footer",
      description: "This dialog has a sticky footer that stays visible while the content scrolls.",
      paragraph:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      close: "Close",
      apply: "Apply",
    },
  },
} as const

export function DialogBasicDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale].basic
  const [controlledOpen, setControlledOpen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger
            render={
              <Button data-demo="dialog-basic-uncontrolled-trigger" variant="outline">
                {demoLabels.openDialog}
              </Button>
            }
          />
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>{demoLabels.editProfile}</DialogTitle>
              <DialogDescription>{demoLabels.editDesc}</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <FieldGroup>
                <Field>
                  <Label htmlFor="dialog-name-1">{demoLabels.name}</Label>
                  <Input id="dialog-name-1" name="name" defaultValue="Pedro Duarte" />
                </Field>
                <Field>
                  <Label htmlFor="dialog-username-1">{demoLabels.username}</Label>
                  <Input id="dialog-username-1" name="username" defaultValue="@peduarte" />
                </Field>
              </FieldGroup>
            </DialogBody>
            <DialogFooter>
              <DialogClose
                render={
                  <Button data-demo="dialog-basic-cancel" variant="outline">
                    {demoLabels.cancel}
                  </Button>
                }
              />
              <Button data-demo="dialog-basic-confirm" type="submit">
                {demoLabels.saveChanges}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger render={<Button variant="outline">{demoLabels.share}</Button>} />
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{demoLabels.share}</DialogTitle>
              <DialogDescription>{demoLabels.shareDesc}</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <div className="flex items-center gap-2">
                <div className="grid flex-1 gap-2">
                  <Label htmlFor="dialog-share-link" className="sr-only">
                    {demoLabels.link}
                  </Label>
                  <Input
                    id="dialog-share-link"
                    defaultValue="https://ui.shadcn.com/docs/installation"
                    readOnly
                  />
                </div>
              </div>
            </DialogBody>
            <DialogFooter className="sm:justify-start">
              <DialogClose render={<Button variant="secondary">{demoLabels.close}</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={controlledOpen} onOpenChange={setControlledOpen}>
          <DialogTrigger
            render={
              <Button data-demo="dialog-basic-controlled-trigger" variant="outline">
                {demoLabels.controlledTrigger}
              </Button>
            }
          />
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>{demoLabels.controlledTitle}</DialogTitle>
              <DialogDescription>{demoLabels.controlledDesc}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                data-demo="dialog-basic-controlled-close"
                size="sm"
                onClick={() => setControlledOpen(false)}
              >
                {demoLabels.close}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <p data-demo="dialog-basic-controlled-state" className="text-xs text-muted-foreground">
        {demoLabels.controlledState(controlledOpen)}
      </p>
    </div>
  )
}

export function DialogConfirmationDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale].confirmation
  const [status, setStatus] = useState<string>(demoLabels.idle)

  return (
    <div className="flex flex-col items-start gap-3">
      <Dialog>
        <DialogTrigger
          render={
            <Button data-demo="dialog-confirmation-trigger" variant="outline">
              {demoLabels.trigger}
            </Button>
          }
        />
        <DialogContent title={demoLabels.title} width={440}>
          <DialogBody>
            <DialogDescription>{demoLabels.description}</DialogDescription>
          </DialogBody>
          <DialogFooter>
            <DialogClose
              render={
                <Button
                  data-demo="dialog-confirmation-cancel"
                  variant="ghost"
                  onClick={() => setStatus(demoLabels.canceled)}
                >
                  {demoLabels.cancel}
                </Button>
              }
            />
            <DialogClose
              render={
                <Button
                  data-demo="dialog-confirmation-discard"
                  variant="outline"
                  onClick={() => setStatus(demoLabels.discarded)}
                >
                  {demoLabels.discard}
                </Button>
              }
            />
            <DialogClose
              render={
                <Button
                  data-demo="dialog-confirmation-save"
                  onClick={() => setStatus(demoLabels.saved)}
                >
                  {demoLabels.save}
                </Button>
              }
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p data-demo="dialog-confirmation-status" className="text-xs text-muted-foreground">
        {demoLabels.statusLabel}: {status}
      </p>
    </div>
  )
}

export function DialogLongContentDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale].longContent
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger
          render={
            <Button data-demo="dialog-long-content-trigger" variant="outline">
              {demoLabels.trigger}
            </Button>
          }
        />
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{demoLabels.title}</DialogTitle>
            <DialogDescription>{demoLabels.description}</DialogDescription>
          </DialogHeader>
          <DialogBody className="max-h-[50vh] overflow-y-auto">
            <div className="flex flex-col gap-4">
              {["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"].map((id) => (
                <p key={id} className="text-sm leading-normal text-muted-foreground">
                  {demoLabels.paragraph}
                </p>
              ))}
            </div>
          </DialogBody>
          <DialogFooter>
            <DialogClose
              render={
                <Button data-demo="dialog-long-content-cancel" variant="outline">
                  {demoLabels.close}
                </Button>
              }
            />
            <DialogClose
              render={<Button data-demo="dialog-long-content-apply">{demoLabels.apply}</Button>}
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
