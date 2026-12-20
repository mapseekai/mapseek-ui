import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn } from "@/registry/lib/utils"

function CardTabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="card-tabs"
      orientation={orientation}
      className={cn(
        "group/card-tabs flex gap-0 overflow-hidden rounded-lg border border-border bg-card text-card-foreground data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row",
        className,
      )}
      {...props}
    />
  )
}

function CardTabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="card-tabs-list"
      className={cn(
        "group/card-tabs-list inline-flex w-fit items-center justify-center bg-muted/40 text-muted-foreground group-data-[orientation=horizontal]/card-tabs:h-auto group-data-[orientation=horizontal]/card-tabs:w-full group-data-[orientation=horizontal]/card-tabs:justify-start group-data-[orientation=horizontal]/card-tabs:border-b group-data-[orientation=horizontal]/card-tabs:border-border group-data-[orientation=vertical]/card-tabs:h-fit group-data-[orientation=vertical]/card-tabs:flex-col group-data-[orientation=vertical]/card-tabs:self-stretch group-data-[orientation=vertical]/card-tabs:justify-start group-data-[orientation=vertical]/card-tabs:border-e group-data-[orientation=vertical]/card-tabs:border-border",
        className,
      )}
      {...props}
    />
  )
}

function CardTabsTrigger({
  variant = "default",
  className,
  ...props
}: TabsPrimitive.Tab.Props & { variant?: "default" | "summary" }) {
  return (
    <TabsPrimitive.Tab
      data-slot="card-tabs-trigger"
      className={cn(
        "relative inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 border-0 px-3 py-2 text-body-md-medium whitespace-nowrap text-foreground/60 transition-colors after:absolute after:bg-primary after:opacity-0 after:transition-opacity hover:text-foreground focus-visible:z-10 focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 focus-visible:after:opacity-100 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-selection-bg data-active:text-primary data-active:after:opacity-100 group-data-[orientation=horizontal]/card-tabs:h-full group-data-[orientation=horizontal]/card-tabs:border-e group-data-[orientation=horizontal]/card-tabs:border-border group-data-[orientation=horizontal]/card-tabs:last:border-e-0 group-data-[orientation=horizontal]/card-tabs:after:inset-x-0 group-data-[orientation=horizontal]/card-tabs:after:bottom-0 group-data-[orientation=horizontal]/card-tabs:after:h-0.5 group-data-[orientation=vertical]/card-tabs:w-full group-data-[orientation=vertical]/card-tabs:justify-start group-data-[orientation=vertical]/card-tabs:border-b group-data-[orientation=vertical]/card-tabs:border-border group-data-[orientation=vertical]/card-tabs:last:border-b-0 group-data-[orientation=vertical]/card-tabs:after:inset-y-0 group-data-[orientation=vertical]/card-tabs:after:end-0 group-data-[orientation=vertical]/card-tabs:after:w-0.5 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        variant === "summary" && "gap-2 px-4 py-3",
        className,
      )}
      {...props}
    />
  )
}

function CardTabsContent({
  variant = "default",
  className,
  ...props
}: TabsPrimitive.Panel.Props & { variant?: "default" | "flush" }) {
  return (
    <TabsPrimitive.Panel
      data-slot="card-tabs-content"
      className={cn(
        "min-w-0 flex-1 p-4 text-body-md/relaxed outline-none",
        variant === "flush" && "p-0",
        className,
      )}
      {...props}
    />
  )
}

export { CardTabs, CardTabsContent, CardTabsList, CardTabsTrigger }
