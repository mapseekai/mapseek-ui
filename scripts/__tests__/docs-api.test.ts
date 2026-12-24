import { expect, it } from "vitest"
import { componentApiCatalog } from "../../packages/docs/src/components/ComponentApi/api-catalog.generated"
import { getRegistryDocItems } from "../../packages/docs/src/components/RegistryItem/registry-data"

it("keeps every API description localized and free of leaked DOM events or placeholders", () => {
  const issues: string[] = []

  for (const [itemName, components] of Object.entries(componentApiCatalog)) {
    for (const component of components) {
      for (const prop of component.props) {
        const ref = `${itemName}.${component.name}.${prop.name}`
        if (prop.name === "dangerouslySetInnerHTML" || /^on[A-Z].*Capture$/u.test(prop.name)) {
          issues.push(`dom-leak: ${ref}`)
        }
        if (!/[\u4e00-\u9fff]/u.test(prop.descriptionZh)) {
          issues.push(`missing-zh: ${ref} => ${prop.descriptionZh}`)
        }
        if (/^组件属性 |^控制\s+[a-z]|[a-z]\s*相关事件回调$/u.test(prop.descriptionZh)) {
          issues.push(`template-zh: ${ref} => ${prop.descriptionZh}`)
        }
        if (/[A-Za-z]+(?:\s+[A-Za-z]+){3,}/u.test(prop.descriptionZh)) {
          issues.push(`english-sentence-in-zh: ${ref} => ${prop.descriptionZh}`)
        }
        if (/Component property |Controls is |[‘’“”]|—/u.test(prop.descriptionEn)) {
          issues.push(`bad-en: ${ref} => ${prop.descriptionEn}`)
        }
      }
    }
  }

  expect(issues).toEqual([])
})

it("provides localized Chinese and English descriptions for every registry index item", () => {
  const items = [...getRegistryDocItems("primitive"), ...getRegistryDocItems("block")]
  expect(items.length).toBeGreaterThan(0)

  const issues: string[] = []
  for (const item of items) {
    if (!item.descriptionZh.trim() || !/[\u4e00-\u9fff]/u.test(item.descriptionZh)) {
      issues.push(`missing-zh: ${item.name} => ${item.descriptionZh}`)
    }
    if (!item.descriptionEn.trim()) {
      issues.push(`missing-en: ${item.name}`)
    }
  }

  expect(issues).toEqual([])
})
