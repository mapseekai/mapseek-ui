export interface FilterPanelLabels {
  readonly builder: string
  readonly noConditions: string
  readonly field: string
  readonly operator: string
  readonly connection: string
  readonly value: string
  readonly valuePlaceholder: string
  readonly removeCondition: string
  readonly addCondition: string
  readonly estimate: string
  readonly rows: string
  readonly clear: string
  readonly apply: string
  readonly sqlLabel?: string
  readonly sqlPlaceholder?: string
}
