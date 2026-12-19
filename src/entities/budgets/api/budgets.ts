import { api } from "../../../shared/client";
import type { Budget, BudgetResponse, UpdateBudget } from "../models";

import { budgetPaths } from "./paths";

// Get all budgets for user
export const getBudgets = async (): Promise<BudgetResponse[]> => {
  const data = await api.get<BudgetResponse[]>(budgetPaths.get());

  return data;
};
// Create one budget
export const createBudget = async ({
  body,
}: Budget): Promise<BudgetResponse> => {
  const data = await api.post<BudgetResponse>(budgetPaths.create(), {}, body);
  return data;
};
// Delete one budget for user
export const deleteBudget = async ({
  budgetId,
}: {
  budgetId: number;
}) => {
  await api.delete(budgetPaths.delete(budgetId));
};

// Update one budget for user

export const updateBudget = async ({
  budgetId,
  body,
}: UpdateBudget): Promise<BudgetResponse> => {
  const data = await api.put<BudgetResponse>(
    budgetPaths.update(budgetId),
    {},
    body,
  );
  return data;
};
