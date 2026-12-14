export type BudgetForm = {
  category: string;
  maxSpend: string;
  theme: string;
};

export const budgetCategory = {
  ENTERTAINMENT: "Entertainment",
  BILLS: "Bills",
  GROCERIES: "Groceries",
  DINING: "Dining Out",
  TRANSPORT: "Transportation",
  PERSONAL: "Personal Care",
  EDUCATION: "Education",
} as const;

export type Category = (typeof budgetCategory)[keyof typeof budgetCategory];
