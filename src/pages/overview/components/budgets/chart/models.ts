import type { BudgetResponse } from "../../../../../entities/budgets/models";

export type ChartProps = {
  limit: number;
  totalSpend: number;
  budgets: BudgetResponse[];
};
