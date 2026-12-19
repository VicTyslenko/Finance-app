import type { BudgetTheme, Category } from "../../shared/models";

export type CreateBudgetBody = {
  category: string;
  theme: string;
};

export type Budget = {
  body: CreateBudgetBody;
};

export type BudgetResponse = {
  budget_id: number;
  category: Category;
  maximum_spend: string;
  theme: BudgetTheme;
  createdAt: Date;
};

export interface UpdateBudget extends Budget {
  budgetId: number;
}
