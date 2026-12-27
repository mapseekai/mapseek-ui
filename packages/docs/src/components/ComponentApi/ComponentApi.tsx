import { componentApiCatalog } from "./api-catalog.generated"
import styles from "./styles.module.css"

export type ComponentApiProps = {
  readonly registryName: string
  readonly locale: "zh-CN" | "en"
}

function anchorFor(name: string): string {
  return `api-${name.toLocaleLowerCase("en")}`
}

export function ComponentApi({ registryName, locale }: ComponentApiProps) {
  const entries = componentApiCatalog[registryName]
  if (!entries || entries.length === 0) return null

  const hasVisibleProps = entries.some((entry) => entry.props.length > 0)
  if (!hasVisibleProps) return null

  const copy =
    locale === "en"
      ? {
          heading: "API reference",
          subtitle:
            "Props extracted from component TypeScript definitions. Standard HTML and Base UI attributes are also passed through.",
          prop: "Property",
          desc: "Description",
          type: "Type",
          defaultVal: "Default",
          required: "Required",
          noOwnProps: "Inherits standard element attributes without extra custom props.",
        }
      : {
          heading: "API 参数",
          subtitle:
            "参数由组件 TypeScript 类型定义自动提取，其余原生 HTML 与 Base UI 属性默认透传。",
          prop: "参数",
          desc: "说明",
          type: "类型",
          defaultVal: "默认值",
          required: "必填",
          noOwnProps: "无额外自定义参数，直接继承原生元素属性。",
        }

  return (
    <section className={styles.root} aria-labelledby="component-api-heading" data-component-api="">
      <div className={styles.header}>
        <h2 id="component-api-heading" className={styles.heading}>
          {copy.heading}
        </h2>
        <p className={styles.subtitle}>{copy.subtitle}</p>
        {entries.length > 1 ? (
          <nav className={styles.quickNav} aria-label={copy.heading}>
            {entries.map((entry) => (
              <a key={entry.name} href={`#${anchorFor(entry.name)}`} className={styles.quickChip}>
                <span>{entry.name}</span>
                <span className={styles.chipCount}>{entry.props.length}</span>
              </a>
            ))}
          </nav>
        ) : null}
      </div>

      <div className={styles.tables}>
        {entries.map((entry) => (
          <div key={entry.name} id={anchorFor(entry.name)} className={styles.block}>
            <div className={styles.blockHeader}>
              <h3 className={styles.blockTitle}>{entry.name}</h3>
              <span className={styles.propCount}>
                {locale === "en"
                  ? `${entry.props.length} ${entry.props.length === 1 ? "prop" : "props"}`
                  : `${entry.props.length} 个参数`}
              </span>
            </div>

            {entry.props.length > 0 ? (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th className={styles.colProp}>{copy.prop}</th>
                      <th className={styles.colDesc}>{copy.desc}</th>
                      <th className={styles.colType}>{copy.type}</th>
                      <th className={styles.colDefault}>{copy.defaultVal}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entry.props.map((prop) => (
                      <tr key={prop.name}>
                        <td className={styles.colProp}>
                          <code className={styles.propName}>{prop.name}</code>
                          {prop.required ? (
                            <>
                              <span
                                className={styles.requiredMark}
                                title={copy.required}
                                aria-hidden="true"
                              >
                                *
                              </span>
                              <span className="sr-only"> ({copy.required})</span>
                            </>
                          ) : null}
                        </td>
                        <td className={styles.colDesc}>
                          {locale === "en" ? prop.descriptionEn : prop.descriptionZh}
                        </td>
                        <td className={styles.colType}>
                          {prop.enumValues ? (
                            <div className={styles.enumList}>
                              {prop.enumValues.map((value) => (
                                <code key={value} className={styles.enumTag}>
                                  {value}
                                </code>
                              ))}
                            </div>
                          ) : (
                            <code className={styles.typeCode}>{prop.type}</code>
                          )}
                        </td>
                        <td className={styles.colDefault}>
                          {prop.defaultValue ? (
                            <code className={styles.defaultCode}>{prop.defaultValue}</code>
                          ) : (
                            <span className={styles.emptyDash}>-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className={styles.emptyNote}>{copy.noOwnProps}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
