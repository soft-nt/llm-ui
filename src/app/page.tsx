"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { ChevronsUpDown, TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import hotelData from "@/data/data1.json";

const chartConfig = {
  price: {
    label: "Price (USD)",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const chartData = hotelData.priceHistory.map((entry) => ({
  month: new Date(entry.date).toLocaleString("en-US", { month: "short", timeZone: "UTC" }),
  price: entry.price,
}));

const firstPrice = hotelData.priceHistory[0].price;
const trending = hotelData.currentPrice >= firstPrice;

export default function Home() {
  const [jsonOpen, setJsonOpen] = useState(true);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-8 gap-6">
      {/* JSON data view */}
      <Collapsible open={jsonOpen} onOpenChange={setJsonOpen} className="w-full max-w-2xl">
        <div className="flex items-center justify-between px-1 mb-2">
          <p className="text-sm font-medium text-muted-foreground">Source data — data1.json</p>
          <CollapsibleTrigger className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
              <ChevronsUpDown className="h-4 w-4" />
              <span className="sr-only">Toggle JSON</span>
            </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <ScrollArea className="h-48 w-full rounded-md border bg-zinc-900 dark:bg-zinc-950">
            <pre className="p-4 text-xs text-zinc-100 font-mono leading-relaxed">
              {JSON.stringify(hotelData, null, 2)}
            </pre>
          </ScrollArea>
        </CollapsibleContent>
      </Collapsible>

      {/* Hotel card */}
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">{hotelData.hotelName}</CardTitle>
              <CardDescription className="mt-1">ID: {hotelData.hotelId}</CardDescription>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-3xl font-bold">${hotelData.currentPrice}</span>
              <Badge variant={trending ? "default" : "secondary"} className="flex items-center gap-1">
                {trending ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {trending ? "Up" : "Down"} vs 6 months ago
              </Badge>
            </div>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <p className="text-sm font-medium text-muted-foreground mb-4">Price history — last 6 months</p>
          <ChartContainer config={chartConfig} className="h-56 w-full">
            <LineChart data={chartData} margin={{ left: 8, right: 8, top: 4, bottom: 4 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(v) => `$${v}`}
                domain={["auto", "auto"]}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                dataKey="price"
                type="natural"
                stroke="var(--color-price)"
                strokeWidth={2}
                dot={{ r: 4, fill: "var(--color-price)" }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
