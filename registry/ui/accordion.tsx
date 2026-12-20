import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import { cn } from "@/registry/lib/utils"

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({
  variant = "default",
  className,
  ...props
}: AccordionPrimitive.Item.Props & { variant?: "default" | "panel" }) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "not-last:border-b",
        variant === "panel" && "overflow-hidden rounded-lg border-0 bg-card text-card-foreground",
        className,
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  variant = "default",
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props & { variant?: "default" | "panel" }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-2.5 text-start text-body-md-medium transition-[background-color,border-color,color] outline-none motion-reduce:transition-none hover:underline focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-ring/20 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-3.5 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          variant === "panel" &&
            "items-center border-0 px-3 py-0 text-headline-sm hover:bg-accent/50 hover:text-foreground hover:no-underline aria-expanded:bg-selection-bg aria-expanded:text-primary",
          className,
        )}
        {...props}
      >
        {children}
        <IconChevronDown
          aria-hidden="true"
          data-slot="accordion-trigger-icon"
          size={14}
          stroke={1.5}
          className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
        />
        <IconChevronUp
          aria-hidden="true"
          data-slot="accordion-trigger-icon"
          size={14}
          stroke={1.5}
          className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  variant = "default",
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props & { variant?: "default" | "flush" }) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-body-md opacity-100 transition-[height,opacity] duration-200 ease-out motion-reduce:transition-none data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
      {...props}
    >
      <div
        className={cn(
          "pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          variant === "flush" && "p-0",
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
