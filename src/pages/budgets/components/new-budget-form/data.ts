import type { CreateBudgetBody } from "../../../../entities/budgets/models";
import { BUDGETS_THEMES } from "../../../../shared/models";
import { budgetCategory } from "../../models";

// Built from BUDGETS_THEMES so the form, list and chart share one set of colours
export const budgetThemes = Object.entries(BUDGETS_THEMES).map(
  ([name, value]) => ({ name, value }),
);

export const DEFAULT_THEME = budgetThemes[0];

export const defaultValues: CreateBudgetBody = {
  category: budgetCategory.ENTERTAINMENT,
  theme: DEFAULT_THEME.name,
};
