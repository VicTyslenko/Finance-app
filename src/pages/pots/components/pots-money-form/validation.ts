import z from "zod";

export const potsValidationSchema = z.object({
  amount: z.number("Enter the number").refine((val) => val > 0, {
    error: "The amount must be greater than zero.",
  }),
});

export type DepositBody = z.infer<typeof potsValidationSchema>;
