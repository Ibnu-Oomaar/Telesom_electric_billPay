"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"

export const description = "Bar chart showing bill statuses for the last month"

export function ChartBarLabelCustom() {

  const billStatisticsState = useSelector((state: RootState) => state.billStatisticsSlice);

  const chartData =
    billStatisticsState.data?.data?.map((item: { status: string; count: number }) => ({
      month: billStatisticsState.data?.month, 
      status: item.status,
      value: item.count,
    })) || []

  const chartConfig = {
    value: {
      label: "Count",
      color: "var(--chart-2)",
    },
    label: {
      color: "var(--foreground)",
    },
  } satisfies ChartConfig

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bill Status Distribution</CardTitle>
        <CardDescription>Month: {billStatisticsState.data?.month}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ left: 42, right: 16 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="status"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <XAxis dataKey="value" type="number" />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar
              dataKey="value"
              layout="vertical"
              fill="var(--color-desktop)"
              className="fill-blue-600"
              radius={4}
            >
              <LabelList
                dataKey=""
                position="insideLeft"
                offset={8}
                className="fill-(--color-label)"
                fontSize={12}
              />
              <LabelList
                dataKey="value"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total bills status during this month
        </div>
      </CardFooter>
    </Card>
  )
}
