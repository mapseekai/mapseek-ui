"use client"

import {
  IconChevronRight,
  IconCircleCheck,
  IconCircleDot,
  IconCircleX,
  IconMinus,
} from "@tabler/icons-react"
import { type ComponentProps, createContext, type HTMLAttributes, useContext, useMemo } from "react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

export type TestResultStatus = "passed" | "failed" | "skipped" | "running"

export interface TestResultsSummaryData {
  passed: number
  failed: number
  skipped: number
  total: number
  duration?: number
}

interface TestResultsContextType {
  summary?: TestResultsSummaryData
}

const TestResultsContext = createContext<TestResultsContextType>({})

const formatDuration = (ms: number) => {
  if (ms < 1000) return `${ms}ms`
  return `${(ms / 1000).toFixed(2)}s`
}

export type TestResultsProps = HTMLAttributes<HTMLDivElement> & {
  summary?: TestResultsSummaryData
}

export const TestResults = ({ summary, className, children, ...props }: TestResultsProps) => {
  const value = useMemo(() => ({ summary }), [summary])

  return (
    <TestResultsContext.Provider value={value}>
      <div
        data-slot="test-results"
        className={cn("overflow-hidden rounded-lg border border-border bg-card", className)}
        {...props}
      >
        {children ??
          (summary && (
            <TestResultsHeader>
              <TestResultsSummary />
              <TestResultsDuration />
            </TestResultsHeader>
          ))}
      </div>
    </TestResultsContext.Provider>
  )
}

export type TestResultsHeaderProps = HTMLAttributes<HTMLDivElement>

export const TestResultsHeader = ({ className, children, ...props }: TestResultsHeaderProps) => (
  <div
    data-slot="test-results-header"
    className={cn(
      "flex items-center justify-between gap-2 border-b border-border px-4 py-3",
      className,
    )}
    {...props}
  >
    {children}
  </div>
)

export type TestResultsTitleProps = HTMLAttributes<HTMLHeadingElement>

export const TestResultsTitle = ({ className, children, ...props }: TestResultsTitleProps) => (
  <h3
    data-slot="test-results-title"
    className={cn("text-body-md-strong text-foreground", className)}
    {...props}
  >
    {children}
  </h3>
)

export type TestResultsSummaryProps = HTMLAttributes<HTMLDivElement>

export const TestResultsSummary = ({ className, children, ...props }: TestResultsSummaryProps) => {
  const { summary } = useContext(TestResultsContext)
  if (!summary) return null

  return (
    <div
      data-slot="test-results-summary"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    >
      {children ?? (
        <>
          <Badge variant="success">
            <IconCircleCheck aria-hidden className="size-3.5" />
            {summary.passed} passed
          </Badge>
          {summary.failed > 0 && (
            <Badge variant="destructive">
              <IconCircleX aria-hidden className="size-3.5" />
              {summary.failed} failed
            </Badge>
          )}
          {summary.skipped > 0 && (
            <Badge variant="warning">
              <IconMinus aria-hidden className="size-3.5" />
              {summary.skipped} skipped
            </Badge>
          )}
        </>
      )}
    </div>
  )
}

export type TestResultsDurationProps = HTMLAttributes<HTMLSpanElement>

export const TestResultsDuration = ({
  className,
  children,
  ...props
}: TestResultsDurationProps) => {
  const { summary } = useContext(TestResultsContext)
  if (!summary?.duration) return null

  return (
    <span
      data-slot="test-results-duration"
      className={cn("font-mono text-body-sm tabular-nums text-muted-foreground", className)}
      {...props}
    >
      {children ?? formatDuration(summary.duration)}
    </span>
  )
}

export type TestResultsProgressProps = HTMLAttributes<HTMLDivElement>

export const TestResultsProgress = ({
  className,
  children,
  ...props
}: TestResultsProgressProps) => {
  const { summary } = useContext(TestResultsContext)
  if (!summary) return null

  const total = Math.max(1, summary.total)
  const passedPercent = Math.round((summary.passed / total) * 100)
  const failedPercent = Math.round((summary.failed / total) * 100)

  return (
    <div
      data-slot="test-results-progress"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      {children ?? (
        <>
          <div
            role="progressbar"
            aria-valuenow={passedPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex h-2 w-full overflow-hidden rounded-sm bg-muted"
          >
            <div className="bg-primary" style={{ width: `${passedPercent}%` }} />
            <div className="bg-destructive" style={{ width: `${failedPercent}%` }} />
          </div>
          <div className="flex items-center justify-between text-body-sm text-muted-foreground">
            <span className="font-mono tabular-nums">
              {summary.passed}/{summary.total} tests passed
            </span>
            <span className="font-mono tabular-nums">{passedPercent}%</span>
          </div>
        </>
      )}
    </div>
  )
}

export type TestResultsContentProps = HTMLAttributes<HTMLDivElement>

export const TestResultsContent = ({ className, children, ...props }: TestResultsContentProps) => (
  <div
    data-slot="test-results-content"
    className={cn("flex flex-col gap-2 p-4", className)}
    {...props}
  >
    {children}
  </div>
)

interface TestSuiteContextType {
  name: string
  status: TestResultStatus
}

const TestSuiteContext = createContext<TestSuiteContextType>({
  name: "",
  status: "passed",
})

export type TestSuiteProps = ComponentProps<typeof Collapsible> & {
  name: string
  status: TestResultStatus
}

export const TestSuite = ({
  name,
  status,
  className,
  children,
  defaultOpen = false,
  ...props
}: TestSuiteProps) => {
  const value = useMemo(() => ({ name, status }), [name, status])

  return (
    <TestSuiteContext.Provider value={value}>
      <Collapsible
        data-slot="test-suite"
        defaultOpen={defaultOpen}
        className={(state) =>
          cn(
            "overflow-hidden rounded-md border border-border",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        {children}
      </Collapsible>
    </TestSuiteContext.Provider>
  )
}

const statusIcon = (status: TestResultStatus) => {
  switch (status) {
    case "passed":
      return <IconCircleCheck aria-hidden className="size-4 shrink-0 text-primary" />
    case "failed":
      return <IconCircleX aria-hidden className="size-4 shrink-0 text-destructive" />
    case "skipped":
      return <IconMinus aria-hidden className="size-4 shrink-0 text-warning" />
    case "running":
      return (
        <IconCircleDot
          aria-hidden
          className="size-4 shrink-0 text-info motion-safe:animate-pulse"
        />
      )
  }
}

export type TestSuiteNameProps = ComponentProps<typeof CollapsibleTrigger>

export const TestSuiteName = ({ className, children, ...props }: TestSuiteNameProps) => {
  const { name, status } = useContext(TestSuiteContext)

  return (
    <CollapsibleTrigger
      data-slot="test-suite-name"
      className={(state) =>
        cn(
          "group flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-start text-body-md-medium outline-none transition-colors hover:bg-accent/50 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <IconChevronRight
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform group-data-[panel-open]:rotate-90"
      />
      {statusIcon(status)}
      <span className="truncate">{children ?? name}</span>
    </CollapsibleTrigger>
  )
}

export type TestSuiteStatsProps = HTMLAttributes<HTMLDivElement> & {
  passed?: number
  failed?: number
  skipped?: number
}

export const TestSuiteStats = ({
  passed = 0,
  failed = 0,
  skipped = 0,
  className,
  children,
  ...props
}: TestSuiteStatsProps) => (
  <div
    data-slot="test-suite-stats"
    className={cn("ms-auto flex items-center gap-2 font-mono text-body-sm tabular-nums", className)}
    {...props}
  >
    {children ?? (
      <>
        {passed > 0 && <span className="text-primary">{passed} passed</span>}
        {failed > 0 && <span className="text-destructive">{failed} failed</span>}
        {skipped > 0 && <span className="text-warning">{skipped} skipped</span>}
      </>
    )}
  </div>
)

export type TestSuiteContentProps = ComponentProps<typeof CollapsibleContent>

export const TestSuiteContent = ({ className, children, ...props }: TestSuiteContentProps) => (
  <CollapsibleContent
    data-slot="test-suite-content"
    className={(state) =>
      cn(
        "divide-y divide-border border-t border-border",
        typeof className === "function" ? className(state) : className,
      )
    }
    {...props}
  >
    {children}
  </CollapsibleContent>
)

interface TestContextType {
  name: string
  status: TestResultStatus
  duration?: number
}

const TestContext = createContext<TestContextType>({
  name: "",
  status: "passed",
})

export type TestProps = HTMLAttributes<HTMLDivElement> & {
  name: string
  status: TestResultStatus
  duration?: number
}

export const Test = ({ name, status, duration, className, children, ...props }: TestProps) => {
  const value = useMemo(() => ({ name, status, duration }), [name, status, duration])

  return (
    <TestContext.Provider value={value}>
      <div
        data-slot="test"
        data-status={status}
        className={cn("flex flex-wrap items-center gap-2 px-3 py-2 text-body-sm", className)}
        {...props}
      >
        {children ?? (
          <>
            <TestStatus />
            <TestName />
            {duration !== undefined && <TestDuration />}
          </>
        )}
      </div>
    </TestContext.Provider>
  )
}

export type TestStatusProps = HTMLAttributes<HTMLSpanElement>

export const TestStatus = ({ className, children, ...props }: TestStatusProps) => {
  const { status } = useContext(TestContext)
  return (
    <span data-slot="test-status" className={cn("inline-flex shrink-0", className)} {...props}>
      {children ?? statusIcon(status)}
    </span>
  )
}

export type TestNameProps = HTMLAttributes<HTMLSpanElement>

export const TestName = ({ className, children, ...props }: TestNameProps) => {
  const { name } = useContext(TestContext)
  return (
    <span
      data-slot="test-name"
      className={cn("min-w-0 flex-1 text-foreground", className)}
      {...props}
    >
      {children ?? name}
    </span>
  )
}

export type TestDurationProps = HTMLAttributes<HTMLSpanElement>

export const TestDuration = ({ className, children, ...props }: TestDurationProps) => {
  const { duration } = useContext(TestContext)
  if (duration === undefined) return null

  return (
    <span
      data-slot="test-duration"
      className={cn("ms-auto font-mono tabular-nums text-muted-foreground", className)}
      {...props}
    >
      {children ?? formatDuration(duration)}
    </span>
  )
}

export type TestErrorProps = HTMLAttributes<HTMLDivElement>

export const TestError = ({ className, children, ...props }: TestErrorProps) => (
  <div
    data-slot="test-error"
    className={cn(
      "mt-2 flex w-full flex-col gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3",
      className,
    )}
    {...props}
  >
    {children}
  </div>
)

export type TestErrorMessageProps = HTMLAttributes<HTMLParagraphElement>

export const TestErrorMessage = ({ className, children, ...props }: TestErrorMessageProps) => (
  <p
    data-slot="test-error-message"
    className={cn("text-body-sm font-medium text-destructive", className)}
    {...props}
  >
    {children}
  </p>
)

export type TestErrorStackProps = HTMLAttributes<HTMLPreElement>

export const TestErrorStack = ({ className, children, ...props }: TestErrorStackProps) => (
  <pre
    data-slot="test-error-stack"
    className={cn(
      "overflow-x-auto font-mono text-body-sm leading-relaxed text-muted-foreground",
      className,
    )}
    {...props}
  >
    {children}
  </pre>
)
