import { AI_ELEMENTS } from "./registry-model"

export type RequiredRegistryDoc = {
  readonly category: "primitive" | "block"
}

export const requiredRegistryDocs: ReadonlyMap<string, RequiredRegistryDoc> = new Map([
  ...AI_ELEMENTS.map((name) => [name, { category: "primitive" }] as const),
  [
    "attachment",
    {
      category: "primitive",
    },
  ],
  [
    "bubble",
    {
      category: "primitive",
    },
  ],
  [
    "marker",
    {
      category: "primitive",
    },
  ],
  [
    "message",
    {
      category: "primitive",
    },
  ],
  [
    "message-scroller",
    {
      category: "primitive",
    },
  ],
  [
    "trace",
    {
      category: "primitive",
    },
  ],
  [
    "accordion",
    {
      category: "primitive",
    },
  ],
  [
    "alert",
    {
      category: "primitive",
    },
  ],
  [
    "alert-dialog",
    {
      category: "primitive",
    },
  ],
  [
    "aspect-ratio",
    {
      category: "primitive",
    },
  ],
  [
    "avatar",
    {
      category: "primitive",
    },
  ],
  [
    "badge",
    {
      category: "primitive",
    },
  ],
  [
    "breadcrumb",
    {
      category: "primitive",
    },
  ],
  [
    "button",
    {
      category: "primitive",
    },
  ],
  [
    "button-group",
    {
      category: "primitive",
    },
  ],
  [
    "calendar",
    {
      category: "primitive",
    },
  ],
  [
    "card",
    {
      category: "primitive",
    },
  ],
  [
    "card-tabs",
    {
      category: "primitive",
    },
  ],
  [
    "chart",
    {
      category: "primitive",
    },
  ],
  [
    "checkbox",
    {
      category: "primitive",
    },
  ],
  [
    "color-input",
    {
      category: "primitive",
    },
  ],
  [
    "collapsible",
    {
      category: "primitive",
    },
  ],
  [
    "combobox",
    {
      category: "primitive",
    },
  ],
  [
    "command",
    {
      category: "primitive",
    },
  ],
  [
    "confirm-dialog",
    {
      category: "primitive",
    },
  ],
  [
    "context-menu",
    {
      category: "primitive",
    },
  ],
  [
    "copy-button",
    {
      category: "primitive",
    },
  ],
  [
    "dialog",
    {
      category: "primitive",
    },
  ],
  [
    "dropdown-menu",
    {
      category: "primitive",
    },
  ],
  [
    "empty",
    {
      category: "primitive",
    },
  ],
  [
    "field",
    {
      category: "primitive",
    },
  ],
  [
    "hover-card",
    {
      category: "primitive",
    },
  ],
  [
    "icon-button",
    {
      category: "primitive",
    },
  ],
  [
    "input",
    {
      category: "primitive",
    },
  ],
  [
    "input-number",
    {
      category: "primitive",
    },
  ],
  [
    "input-group",
    {
      category: "primitive",
    },
  ],
  [
    "item",
    {
      category: "primitive",
    },
  ],
  [
    "json-viewer",
    {
      category: "primitive",
    },
  ],
  [
    "kbd",
    {
      category: "primitive",
    },
  ],
  [
    "label",
    {
      category: "primitive",
    },
  ],
  [
    "menubar",
    {
      category: "primitive",
    },
  ],
  [
    "native-select",
    {
      category: "primitive",
    },
  ],
  [
    "navigation-menu",
    {
      category: "primitive",
    },
  ],
  [
    "pagination",
    {
      category: "primitive",
    },
  ],
  [
    "popover",
    {
      category: "primitive",
    },
  ],
  [
    "progress",
    {
      category: "primitive",
    },
  ],
  [
    "radio-group",
    {
      category: "primitive",
    },
  ],
  [
    "button-radio-group",
    {
      category: "primitive",
    },
  ],
  [
    "separator",
    {
      category: "primitive",
    },
  ],
  [
    "scroll-area",
    {
      category: "primitive",
    },
  ],
  [
    "select",
    {
      category: "primitive",
    },
  ],
  [
    "sheet",
    {
      category: "primitive",
    },
  ],
  [
    "skeleton",
    {
      category: "primitive",
    },
  ],
  [
    "slider",
    {
      category: "primitive",
    },
  ],
  [
    "spinner",
    {
      category: "primitive",
    },
  ],
  [
    "switch",
    {
      category: "primitive",
    },
  ],
  [
    "table",
    {
      category: "primitive",
    },
  ],
  [
    "tabs",
    {
      category: "primitive",
    },
  ],
  [
    "textarea",
    {
      category: "primitive",
    },
  ],
  [
    "timeline",
    {
      category: "primitive",
    },
  ],
  [
    "query-builder",
    {
      category: "primitive",
    },
  ],
  [
    "tooltip",
    {
      category: "primitive",
    },
  ],
  [
    "toggle",
    {
      category: "primitive",
    },
  ],
  [
    "toggle-group",
    {
      category: "primitive",
    },
  ],
  [
    "band-stat",
    {
      category: "block",
    },
  ],
  [
    "toolbox",
    {
      category: "block",
    },
  ],
  [
    "notification-center",
    {
      category: "block",
    },
  ],
  [
    "processing-timeline",
    {
      category: "block",
    },
  ],
  [
    "service-endpoint-row",
    {
      category: "block",
    },
  ],
  [
    "storage-meter",
    {
      category: "block",
    },
  ],
  [
    "add-field-form",
    {
      category: "block",
    },
  ],
  [
    "attr-inspector",
    {
      category: "block",
    },
  ],
  [
    "attr-table",
    {
      category: "block",
    },
  ],
  [
    "crs-picker",
    {
      category: "block",
    },
  ],
  [
    "filter-panel",
    {
      category: "block",
    },
  ],
  [
    "json-editor",
    {
      category: "block",
    },
  ],
  [
    "layer-panel",
    {
      category: "block",
    },
  ],
  [
    "map-controls",
    {
      category: "block",
    },
  ],
  [
    "map-coordinate-status",
    {
      category: "block",
    },
  ],
  [
    "map-search",
    {
      category: "block",
    },
  ],
  [
    "map-switcher",
    {
      category: "block",
    },
  ],
  [
    "pixel-probe",
    {
      category: "block",
    },
  ],
  [
    "schema-form",
    {
      category: "block",
    },
  ],
  [
    "split-tool-picker",
    {
      category: "block",
    },
  ],
  [
    "raster-style-panel",
    {
      category: "block",
    },
  ],
  [
    "toggle-config-popover",
    {
      category: "block",
    },
  ],
  [
    "toast",
    {
      category: "primitive",
    },
  ],
  [
    "form",
    {
      category: "primitive",
    },
  ],
  [
    "input-otp",
    {
      category: "primitive",
    },
  ],
  [
    "resizable",
    {
      category: "primitive",
    },
  ],
  [
    "sidebar",
    {
      category: "primitive",
    },
  ],
] as const)
