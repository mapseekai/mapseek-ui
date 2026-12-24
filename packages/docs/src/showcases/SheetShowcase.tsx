import { Button } from "@registry/ui/button"
import { Input } from "@registry/ui/input"
import { Label } from "@registry/ui/label"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@registry/ui/sheet"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    openRight: "打开侧边抽屉",
    editProfile: "编辑资料",
    editDesc: "在这里修改你的个人资料，完成后点击保存。",
    name: "姓名",
    username: "用户名",
    saveChanges: "保存修改",
    close: "关闭",
    openBottom: "打开底部抽屉",
    bottomTitle: "底部抽屉",
    bottomDesc: "支持 top、right、bottom、left 四个方向。",
    bottomContent: "适合放置紧凑的确认操作或辅助面板。",
  },
  en: {
    openRight: "Open",
    editProfile: "Edit profile",
    editDesc: "Make changes to your profile here. Click save when you're done.",
    name: "Name",
    username: "Username",
    saveChanges: "Save changes",
    close: "Close",
    openBottom: "Bottom sheet",
    bottomTitle: "Bottom sheet",
    bottomDesc: "Supports top, right, bottom, and left sides.",
    bottomContent: "Useful for compact confirmation panels or secondary actions.",
  },
} as const

export function SheetOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex flex-wrap gap-3">
      <Sheet>
        <SheetTrigger
          render={
            <Button data-demo="sheet-right-trigger" variant="outline">
              {demoLabels.openRight}
            </Button>
          }
        />
        <SheetContent data-demo="sheet-right-content" closeLabel={demoLabels.close}>
          <SheetHeader>
            <SheetTitle>{demoLabels.editProfile}</SheetTitle>
            <SheetDescription>{demoLabels.editDesc}</SheetDescription>
          </SheetHeader>
          <SheetBody variant="padded" className="flex-1">
            <div className="grid auto-rows-min gap-6">
              <div className="grid gap-3">
                <Label htmlFor="sheet-demo-name">{demoLabels.name}</Label>
                <Input id="sheet-demo-name" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="sheet-demo-username">{demoLabels.username}</Label>
                <Input id="sheet-demo-username" defaultValue="@peduarte" />
              </div>
            </div>
          </SheetBody>
          <SheetFooter>
            <Button type="submit">{demoLabels.saveChanges}</Button>
            <SheetClose
              render={
                <Button data-demo="sheet-right-close" variant="outline">
                  {demoLabels.close}
                </Button>
              }
            />
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Sheet>
        <SheetTrigger
          render={
            <Button data-demo="sheet-bottom-trigger" variant="outline">
              {demoLabels.openBottom}
            </Button>
          }
        />
        <SheetContent data-demo="sheet-bottom-content" side="bottom" closeLabel={demoLabels.close}>
          <SheetHeader>
            <SheetTitle>{demoLabels.bottomTitle}</SheetTitle>
            <SheetDescription>{demoLabels.bottomDesc}</SheetDescription>
          </SheetHeader>
          <SheetBody variant="padded">
            <p className="text-sm text-muted-foreground">{demoLabels.bottomContent}</p>
          </SheetBody>
          <SheetFooter>
            <SheetClose
              render={
                <Button data-demo="sheet-bottom-close" variant="outline">
                  {demoLabels.close}
                </Button>
              }
            />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
