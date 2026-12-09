import * as z from "zod";

export const validationSchema = z.object({
  category: z.string(),
  maximum_spend: z
    .number({ message: "Enter an amount" })
    .positive("Amount must be greater than 0")
    .multipleOf(0.01, "Use at most 2 decimal places")
    .max(9_999_999_999.99, "Amount is too large"),
  theme: z.string(),
});

export type BudgetValidationBody = z.infer<typeof validationSchema>;
