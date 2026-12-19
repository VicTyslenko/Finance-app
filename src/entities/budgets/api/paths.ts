export const budgetPaths = {
  get: () => `/budgets`,
  create: () => `/budgets`,
  delete: (budget_id: number) => `/budgets/${budget_id}`,
  update: (budget_id: number) => `/budgets/${budget_id}`,
};
