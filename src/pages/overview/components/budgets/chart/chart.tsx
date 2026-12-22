import { useEffect, useRef } from "react";

import * as echarts from "echarts";

import type { BudgetResponse } from "../../../../../entities/budgets/models";
import { BUDGETS_THEMES } from "../../../../../shared/models";

import type { ChartProps } from "./models";

// One slice per budget, sized by its limit and coloured by its theme
const toSlices = (budgets: BudgetResponse[]) =>
  budgets.map((b) => ({
    name: b.category,
    value: Number(b.maximum_spend),
    itemStyle: {
      color: BUDGETS_THEMES[b.theme],
      // Thin white gap between slices so neighbouring colours don't blur together
      borderColor: "#fff",
      borderWidth: 2,
    },
  }));

const option = ({ totalSpend, limit, budgets }: ChartProps) => {
  const slices = toSlices(budgets);

  return {
    // Sits inside the hole of the donut
    title: {
      text: `$${totalSpend}`,
      subtext: `of $${limit} limit`,
      top: "center",
      itemGap: 2,
      textStyle: { fontSize: 32, fontWeight: "bold", color: "#201F24" },
      subtextStyle: { fontSize: 12, color: "#696868" },
    },
    tooltip: {
      trigger: "item",
      valueFormatter: (value: number) => `$${value}`,
    },
    series: [
      {
        name: "Budgets",
        type: "pie",
        radius: ["82%", "100%"],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: "center",
        },
        labelLine: {
          show: false,
        },
        data: slices,
      },
      // Inner ring — same slices, washed out
      {
        name: "Budgets",
        type: "pie",
        radius: ["60%", "82%"],
        avoidLabelOverlap: false,
        label: {
          show: false,
        },
        labelLine: {
          show: false,
        },
        itemStyle: { opacity: 0.45 },
        silent: true,
        data: slices,
      },
    ],
  };
};

export const Chart = ({ limit, totalSpend, budgets }: ChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

  // Create once on mount, dispose on unmount
  useEffect(() => {
    if (!containerRef.current) return;

    const chart = echarts.init(containerRef.current);
    chartRef.current = chart;

    // init measures the container once, so keep it in sync with layout changes
    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  // Push new data into the existing chart whenever the props change
  useEffect(() => {
    chartRef.current?.setOption(option({ totalSpend, limit, budgets }));
  }, [totalSpend, limit, budgets]);

  return <div ref={containerRef} className="h-60 w-50 flex-1" />;
};
