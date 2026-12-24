import { expect, it } from "vitest"
import { TOOLBOX_LABELS_EN, TOOLBOX_LABELS_ZH_CN } from "./labels"

it("ends toolbox search placeholders with an ellipsis", () => {
  expect(TOOLBOX_LABELS_ZH_CN.search.endsWith("…")).toBe(true)
  expect(TOOLBOX_LABELS_EN.search.endsWith("…")).toBe(true)
})

it("exposes parameter status copy without buffer-specific labels", () => {
  expect(TOOLBOX_LABELS_ZH_CN.parametersValid).toBe("参数有效，可以运行工具")
  expect(TOOLBOX_LABELS_EN.parametersValid).toBe("Parameters are valid. The tool is ready to run.")
  expect("distanceRequired" in TOOLBOX_LABELS_ZH_CN).toBe(false)
})
