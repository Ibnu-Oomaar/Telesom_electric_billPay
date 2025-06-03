"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

dayjs.extend(relativeTime)

const useChartData = () => {
  const get_all_my_bill_state = useSelector((state: RootState) => state.get_all_my_bill_slice);
  const get_all_my_bill_by_zaad_state = useSelector((state: RootState) => state.get_all_bills_by_zaad_slice);
  const get_all_my_bill_by_edahab_state = useSelector((state: RootState) => state.get_all_bills_by_edahab_slice);

  const bills = [
    ...(get_all_my_bill_state.data?.bill || []),
    ...(get_all_my_bill_by_zaad_state.data?.bill || []),
    ...(get_all_my_bill_by_edahab_state.data?.bill || [])
  ]

  const defaultChartData = [
    { month: "January", payment: 10, },
    { month: "February", payment: 35 },
    { month: "March", payment: 29 },
    { month: "April", payment: 55 },
    { month: "May", payment: 100 },
    { month: "June", payment: 60 },
    { month: "July", payment: 66 },
    { month: "August", payment: 22 },
    { month: "September", payment: 44 },
    { month: "October", payment: 83 },
    { month: "November", payment: 59 },
    { month: "December", payment: 15 },
  ]
  
  const chartData =
  bills.length > 0
    ? bills
        .map((bill) => ({
          monthNumber: dayjs(bill.payed_At).month(),
          month: dayjs(bill.payed_At).format("MMMM"),
          payment: Number(bill.amount),
        }))
        .sort((a, b) => a.monthNumber - b.monthNumber)
        .map(({ month, payment }) => ({ month, payment })) 
    : defaultChartData


  const highestMonth = chartData.reduce(
    (max, current) => (current.payment > max.payment ? current : max),
    { month: "", payment: 0 }
  )

  return { chartData, highestMonth }
}

const chartConfig = {
  payment: {
    label: "Amount $",
    color: "hsl(var(--chart-1))",
  },
  month: {
    label: "Time",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function Component() {
  const { chartData, highestMonth } = useChartData()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bill Analysis Over 12 Months</CardTitle>
        <CardDescription>
          Showing the amount paid for each month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="payment"
              type="natural"
              fill="var(--color-payment)"
              fillOpacity={0.4}
              stroke="var(--color-payment)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-normal">
              The highest amount paid was in {highestMonth.month} with a value of ${highestMonth.payment} <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-normal text-muted-foreground">
              Data analyzed from bills stored in the system
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
