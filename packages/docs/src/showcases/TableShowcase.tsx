import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/ui/table"
import type { LocalizedDemoProps } from "./types"

const invoices = [
  { invoice: "INV001", status: "Paid", amount: "$250.00", method: "Credit Card" },
  { invoice: "INV002", status: "Pending", amount: "$150.00", method: "PayPal" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00", method: "Bank Transfer" },
  { invoice: "INV004", status: "Paid", amount: "$450.00", method: "Credit Card" },
  { invoice: "INV005", status: "Paid", amount: "$550.00", method: "PayPal" },
  { invoice: "INV006", status: "Pending", amount: "$200.00", method: "Bank Transfer" },
  { invoice: "INV007", status: "Unpaid", amount: "$300.00", method: "Credit Card" },
] as const

const labels = {
  "zh-CN": {
    caption: "近期账单列表。",
    invoice: "账单号",
    status: "状态",
    method: "支付方式",
    amount: "金额",
    total: "合计",
    statuses: { Paid: "已支付", Pending: "待处理", Unpaid: "未支付" },
    methods: { "Credit Card": "信用卡", PayPal: "PayPal", "Bank Transfer": "银行转账" },
  },
  en: {
    caption: "A list of your recent invoices.",
    invoice: "Invoice",
    status: "Status",
    method: "Method",
    amount: "Amount",
    total: "Total",
    statuses: { Paid: "Paid", Pending: "Pending", Unpaid: "Unpaid" },
    methods: { "Credit Card": "Credit Card", PayPal: "PayPal", "Bank Transfer": "Bank Transfer" },
  },
} as const

export function TableOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <Table>
      <TableCaption>{demoLabels.caption}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-24">{demoLabels.invoice}</TableHead>
          <TableHead>{demoLabels.status}</TableHead>
          <TableHead>{demoLabels.method}</TableHead>
          <TableHead className="text-right">{demoLabels.amount}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((item) => (
          <TableRow key={item.invoice}>
            <TableCell>
              <span className="font-medium">{item.invoice}</span>
            </TableCell>
            <TableCell>{demoLabels.statuses[item.status]}</TableCell>
            <TableCell>{demoLabels.methods[item.method]}</TableCell>
            <TableCell className="text-right">{item.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>{demoLabels.total}</TableCell>
          <TableCell className="text-right">$2,250.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
