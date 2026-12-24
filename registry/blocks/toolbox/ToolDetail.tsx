import {
  IconArrowLeft,
  IconCircleCheck,
  IconStar,
  IconStarFilled,
  IconTools,
  IconX,
} from "@tabler/icons-react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { ToolboxLabels, ToolboxTool } from "./types"

export type ToolDetailProps = {
  readonly tool: ToolboxTool
  readonly favored: boolean
  readonly completed: boolean
  readonly canRun?: boolean
  readonly renderDetail?: (tool: ToolboxTool) => ReactNode
  readonly labels: ToolboxLabels
  readonly onFavoriteChange: (id: string, favored: boolean) => void
  readonly onBack: () => void
  readonly onOpenChange: (open: boolean) => void
  readonly onRun: (id: string) => void
}

export function ToolDetail({
  tool,
  favored,
  completed,
  canRun = true,
  renderDetail,
  labels,
  onFavoriteChange,
  onBack,
  onOpenChange,
  onRun,
}: ToolDetailProps) {
  const ToolIcon = tool.icon
  const detailContent = renderDetail?.(tool)

  return (
    <>
      <header className="flex items-center gap-2 border-b border-border px-3 py-2.5">
        <Button tone="primary" variant="plain" size="sm" type="button" onClick={onBack}>
          <IconArrowLeft data-icon="inline-start" className="rtl:rotate-180" aria-hidden="true" />{" "}
          {labels.back}
        </Button>
        <span className="flex-1" />
        <Button
          variant="ghost"
          size="icon-sm"
          type="button"
          aria-label={favored ? labels.unfavorite(tool.label) : labels.favorite(tool.label)}
          aria-pressed={favored}
          onClick={() => onFavoriteChange(tool.id, !favored)}
        >
          {favored ? (
            <IconStarFilled className="fill-current text-primary" aria-hidden="true" />
          ) : (
            <IconStar className="text-muted-foreground" aria-hidden="true" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={labels.close}
          onClick={() => onOpenChange(false)}
        >
          <IconX aria-hidden="true" />
        </Button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <div className="flex items-start gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <ToolIcon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-headline-sm">{tool.label}</h2>
            <p className="mt-1 text-body-md text-muted-foreground">{tool.description}</p>
          </div>
        </div>
        <Separator className="my-4" />
        {detailContent != null && (
          <>
            <h3 className="mb-3 text-body-md-strong">{labels.parameters}</h3>
            {detailContent}
          </>
        )}
        {canRun && (
          <Alert className={detailContent != null ? "mt-4" : undefined}>
            <IconCircleCheck aria-hidden="true" />
            <AlertDescription>{labels.parametersValid}</AlertDescription>
          </Alert>
        )}
      </div>
      <Separator />
      <footer className="p-3">
        {completed && (
          <div role="status" className="mb-2 text-body-sm text-primary">
            {labels.completed}
          </div>
        )}
        <Button className="w-full" disabled={!canRun} onClick={() => onRun(tool.id)}>
          <IconTools data-icon="inline-start" aria-hidden="true" />
          {labels.run(tool.label)}
        </Button>
      </footer>
    </>
  )
}
