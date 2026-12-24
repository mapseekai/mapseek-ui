import { IconChevronDown, IconDatabase, IconRefresh } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { formatBytes } from "./format-bytes"
import type { StorageMeterProps } from "./types"

/**
 * Inline storage-usage chip + breakdown popover. Pure view — data, labels and
 * the isolation footer are injected. See BLOCKS-EXTRACTION.md § StorageMeter.
 *
 * Collapsed (default): tiny button — icon + used/quota + mini progress bar.
 * Click → opens a Popover with per-bucket breakdown and an app-supplied footer.
 */
export function StorageMeter({
  data,
  loading,
  error,
  errorLabel,
  onRefresh,
  labels,
  footer,
  className,
}: StorageMeterProps) {
  if (data.unsupported) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <span className="inline-flex h-6 items-center gap-1 rounded-sm border border-dashed border-border px-2 font-sans text-body-sm leading-none text-muted-foreground">
              <IconDatabase size={11} /> {labels.unsupported}
            </span>
          }
        />
        <TooltipContent>{labels.unsupportedHint}</TooltipContent>
      </Tooltip>
    )
  }

  const rawPct = data.ratio * 100
  const pct = Number.isFinite(rawPct) ? Math.max(0, Math.min(100, Math.round(rawPct))) : 0
  const det = data.details
  const progressTone = pct >= 95 ? "destructive" : pct >= 80 ? "warning" : "default"
  const hasDetails = det.fileSystem != null || det.indexedDB != null || (det.caches ?? 0) > 0

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            size="xs"
            variant="outline"
            aria-label={`${labels.used} ${formatBytes(data.usage)} / ${formatBytes(data.quota)} (${pct}%)`}
            className={cn("inline-flex h-6 cursor-pointer items-center", className)}
          >
            <IconDatabase data-icon="inline-start" className="opacity-70" />
            <span className="inline-flex items-baseline gap-[3px] whitespace-nowrap font-mono text-body-sm tabular-nums">
              <strong className="font-semibold">{formatBytes(data.usage)}</strong>
              <span className="opacity-60">/</span>
              <span className="opacity-80">{formatBytes(data.quota)}</span>
            </span>
            <Progress aria-hidden value={pct} className="w-14" tone={progressTone} />
            <IconChevronDown data-icon="inline-end" className="opacity-70" />
          </Button>
        }
      />
      <PopoverContent
        variant="flush"
        side="bottom"
        align="end"
        sideOffset={6}
        aria-label={labels.details}
        className="w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <IconDatabase size={14} className="shrink-0 text-muted-foreground" />
          <span className="text-body-md-medium text-foreground">{labels.title}</span>
          <div className="ms-auto flex items-center gap-1.5">
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 font-mono text-label-md tabular-nums",
                progressTone === "destructive"
                  ? "bg-destructive/10 text-destructive"
                  : progressTone === "warning"
                    ? "bg-warning/15 text-warning"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {pct}%
            </span>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    tone="muted"
                    variant="ghost"
                    size="icon-xs"
                    onClick={onRefresh}
                    disabled={loading}
                    aria-label={labels.refresh}
                    className="disabled:cursor-progress"
                  >
                    <IconRefresh />
                  </Button>
                }
              />
              <TooltipContent>{labels.refresh}</TooltipContent>
            </Tooltip>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-3">
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-2">
              <div className="inline-flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-headline-md text-foreground">{formatBytes(data.usage)}</span>
                <span className="text-body-sm text-muted-foreground">
                  / {formatBytes(data.quota)}
                </span>
              </div>
              <span className="font-mono text-body-sm tabular-nums text-muted-foreground">
                {labels.available} {formatBytes(data.available)}
              </span>
            </div>
            <Progress value={pct} tone={progressTone} />
          </div>

          {hasDetails && (
            <div className="flex flex-col gap-1.5 rounded-md bg-muted/40 px-2.5 py-2 font-mono text-body-sm text-muted-foreground tnum">
              {det.fileSystem != null && (
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-body-sm text-muted-foreground">OPFS</span>
                  <span className="font-medium text-foreground">{formatBytes(det.fileSystem)}</span>
                </div>
              )}
              {det.indexedDB != null && (
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-body-sm text-muted-foreground">IndexedDB</span>
                  <span className="font-medium text-foreground">{formatBytes(det.indexedDB)}</span>
                </div>
              )}
              {det.caches != null && det.caches > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-body-sm text-muted-foreground">Caches</span>
                  <span className="font-medium text-foreground">{formatBytes(det.caches)}</span>
                </div>
              )}
            </div>
          )}

          {error && (
            <p className="text-body-sm text-destructive">
              {errorLabel ? errorLabel(error) : error}
            </p>
          )}
        </div>

        {footer && (
          <div className="border-t border-border bg-muted/30 px-3 py-2 text-body-sm text-muted-foreground">
            {footer}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
