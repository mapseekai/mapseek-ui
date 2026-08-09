export interface RasterStylePanelLabels {
  readonly mosaicSelection: string
  readonly mosaicSelectionModes: Readonly<
    Record<"first" | "highest" | "lowest" | "mean" | "median", string>
  >
  readonly colormapNone: string
  readonly colormapNamed: string
  readonly colormapCustom: string
  readonly renderMode: string
  readonly renderSingle: string
  readonly renderRgb: string
  readonly colormapStopValue: (position: number) => string
  readonly colormapStopColor: (position: number) => string
  readonly addColormapStop: string
  readonly removeColormapStop: (position: number) => string
  readonly colormapNoDataColor: string
  readonly customNoData: string
  readonly customStretchMinimum: (position: number) => string
  readonly customStretchMaximum: (position: number) => string
  readonly stretchPercentileLow: string
  readonly stretchPercentileHigh: string
  readonly stretchStandardDeviation: string
  readonly invalidNumber: (label: string) => string
  readonly invalidColor: (label: string) => string
  readonly decrementValue: (label: string) => string
  readonly incrementValue: (label: string) => string
}
