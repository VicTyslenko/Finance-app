export const categories = {
  ALL: "All transactions",
  ENTERTAINMENT: "Entertainment",
  BILLS: "Bills",
  GROCERIES: "Groceries",
  DINING: "Dining out",
  TRANSPORT: "Transportation",
} as const;

export type Category = (typeof categories)[keyof typeof categories];

// Colour-blind-safe palette, validated in this order (neighbours stay distinct).
// No red: it's reserved for danger. Names are stored in the database.
export const BUDGETS_THEMES = {
  Blue: "#257DE0",
  Orange: "#F47230",
  Aqua: "#00B894",
  Yellow: "#F2A600",
  Pink: "#EE7FAC",
  Green: "#008A17",
  Violet: "#6A4CE2",
} as const;

export type BudgetTheme = keyof typeof BUDGETS_THEMES;
