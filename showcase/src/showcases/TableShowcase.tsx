import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@registry/ui/table"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    title: "要素属性表",
    headers: { id: "编号", name: "名称", type: "几何类型", area: "面积" },
    rows: [
      { id: "feat-001", name: "长江", type: "LineString", area: "-" },
      { id: "feat-002", name: "四川盆地", type: "Polygon", area: "485,000 km2" },
      { id: "feat-003", name: "天门山", type: "Point", area: "-" },
    ],
  },
  en: {
    title: "Feature table",
    headers: { id: "ID", name: "Name", type: "Type", area: "Area" },
    rows: [
      { id: "feat-001", name: "Yangtze River", type: "LineString", area: "-" },
      { id: "feat-002", name: "Sichuan Basin", type: "Polygon", area: "485,000 km2" },
      { id: "feat-003", name: "Tianmen Mountain", type: "Point", area: "-" },
    ],
  },
} as const

export function TableOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="max-w-lg space-y-3">
      <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
        {demoLabels.title}
      </h4>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{demoLabels.headers.id}</TableHead>
            <TableHead>{demoLabels.headers.name}</TableHead>
            <TableHead>{demoLabels.headers.type}</TableHead>
            <TableHead>{demoLabels.headers.area}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {demoLabels.rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.type}</TableCell>
              <TableCell>{row.area}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
