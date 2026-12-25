"use client"

import { IconChevronRight, IconFile, IconFolder, IconFolderOpen } from "@tabler/icons-react"
import {
  type ComponentProps,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

import { cn } from "@/registry/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible"

// Adapted by Mapseek from shadcn/ui & Vercel AI Elements (Apache-2.0 / MIT).

interface FileTreeContextType {
  expandedPaths: Set<string>
  togglePath: (path: string) => void
  selectedPath?: string
  onSelect?: (path: string) => void
}

const FileTreeContext = createContext<FileTreeContextType>({
  expandedPaths: new Set(),
  togglePath: () => undefined,
})

export type FileTreeProps = Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> & {
  expanded?: Set<string>
  defaultExpanded?: Set<string>
  selectedPath?: string
  onSelect?: (path: string) => void
  onExpandedChange?: (expanded: Set<string>) => void
}

export const FileTree = ({
  expanded: controlledExpanded,
  defaultExpanded = new Set(),
  selectedPath,
  onSelect,
  onExpandedChange,
  className,
  children,
  ...props
}: FileTreeProps) => {
  const [internalExpanded, setInternalExpanded] = useState(() => new Set(defaultExpanded))
  const expandedPaths = controlledExpanded ?? internalExpanded

  const togglePath = useCallback(
    (path: string) => {
      const next = new Set(expandedPaths)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      if (controlledExpanded === undefined) setInternalExpanded(next)
      onExpandedChange?.(next)
    },
    [controlledExpanded, expandedPaths, onExpandedChange],
  )

  const contextValue = useMemo(
    () => ({ expandedPaths, togglePath, selectedPath, onSelect }),
    [expandedPaths, togglePath, selectedPath, onSelect],
  )

  return (
    <FileTreeContext.Provider value={contextValue}>
      <div
        role="tree"
        data-slot="file-tree"
        className={cn(
          "rounded-lg border border-border bg-card p-2 font-mono text-body-md text-card-foreground",
          className,
        )}
        {...props}
      >
        <div className="flex flex-col gap-0.5">{children}</div>
      </div>
    </FileTreeContext.Provider>
  )
}

export type FileTreeIconProps = HTMLAttributes<HTMLSpanElement>

export const FileTreeIcon = ({ className, children, ...props }: FileTreeIconProps) => (
  <span
    data-slot="file-tree-icon"
    className={cn("inline-flex shrink-0 items-center", className)}
    {...props}
  >
    {children}
  </span>
)

export type FileTreeNameProps = HTMLAttributes<HTMLSpanElement>

export const FileTreeName = ({ className, children, ...props }: FileTreeNameProps) => (
  <span data-slot="file-tree-name" className={cn("truncate", className)} {...props}>
    {children}
  </span>
)

export type FileTreeActionsProps = HTMLAttributes<HTMLDivElement>

export const FileTreeActions = ({ className, children, ...props }: FileTreeActionsProps) => (
  <div
    data-slot="file-tree-actions"
    role="toolbar"
    className={cn("ms-auto flex items-center gap-1", className)}
    onClick={(e) => e.stopPropagation()}
    onKeyDown={(e) => e.stopPropagation()}
    {...props}
  >
    {children}
  </div>
)

export type FileTreeFolderProps = ComponentProps<"div"> & {
  path: string
  name: string
}

export const FileTreeFolder = ({
  path,
  name,
  className,
  children,
  ...props
}: FileTreeFolderProps) => {
  const { expandedPaths, togglePath, selectedPath, onSelect } = useContext(FileTreeContext)
  const isExpanded = expandedPaths.has(path)
  const isSelected = selectedPath === path

  return (
    <div data-slot="file-tree-folder" className={cn("min-w-0", className)} {...props}>
      <Collapsible onOpenChange={() => togglePath(path)} open={isExpanded}>
        <CollapsibleTrigger
          aria-expanded={isExpanded}
          onClick={() => onSelect?.(path)}
          render={
            <button
              type="button"
              className={cn(
                "flex w-full cursor-pointer items-center gap-1.5 rounded-sm px-2 py-1 text-start outline-none transition-colors hover:bg-accent/50 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20",
                isSelected &&
                  "bg-selection-bg text-primary hover:bg-selection-bg hover:text-primary",
              )}
            />
          }
        >
          <IconChevronRight
            aria-hidden
            className={cn(
              "size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform",
              isExpanded && "rotate-90",
            )}
          />
          <FileTreeIcon>
            {isExpanded ? (
              <IconFolderOpen aria-hidden className="size-4 text-info" />
            ) : (
              <IconFolder aria-hidden className="size-4 text-info" />
            )}
          </FileTreeIcon>
          <FileTreeName>{name}</FileTreeName>
        </CollapsibleTrigger>
        <CollapsibleContent>
          {/* biome-ignore lint/a11y/useSemanticElements: WAI-ARIA treeitem children container requires role="group", not a form fieldset. */}
          <div role="group" className="ms-3 border-s border-border ps-2">
            {children}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

export type FileTreeFileProps = ComponentProps<"button"> & {
  path: string
  name: string
  icon?: ReactNode
}

export const FileTreeFile = ({
  path,
  name,
  icon,
  className,
  children,
  onClick,
  ...props
}: FileTreeFileProps) => {
  const { selectedPath, onSelect } = useContext(FileTreeContext)
  const isSelected = selectedPath === path

  return (
    <button
      role="treeitem"
      aria-selected={isSelected}
      data-slot="file-tree-file"
      type="button"
      onClick={(event) => {
        onSelect?.(path)
        onClick?.(event)
      }}
      className={cn(
        "flex w-full cursor-pointer items-center gap-1.5 rounded-sm px-2 py-1 ps-6 text-start outline-none transition-colors hover:bg-accent/50 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20",
        isSelected && "bg-selection-bg text-primary hover:bg-selection-bg hover:text-primary",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <FileTreeIcon>
            {icon ?? <IconFile aria-hidden className="size-4 text-muted-foreground" />}
          </FileTreeIcon>
          <FileTreeName>{name}</FileTreeName>
        </>
      )}
    </button>
  )
}
