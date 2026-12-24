import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@registry/ui/resizable"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    one: "面板一",
    two: "面板二",
    three: "面板三",
  },
  en: {
    one: "One",
    two: "Two",
    three: "Three",
  },
} as const

export function ResizableOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="w-full max-w-md rounded-lg border border-border" data-demo="resizable-nested">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="50%">
          <div className="flex h-52 items-center justify-center p-6">
            <span className="font-semibold">{demoLabels.one}</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="50%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="35%">
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">{demoLabels.two}</span>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="65%">
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">{demoLabels.three}</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
