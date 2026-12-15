import * as z from "zod";

export const validationPotSchema = z.object({
  name: z
    .string()
    .max(30, "Name has to be 30 characters or fewer.")
    .min(2, "Name is too short."),
  target: z
    .number("Enter number.")
    .positive("Number has to be greater than zero.")
    .max(9_999_999_999.99, "Number has to be 12 charecters long or less.")
    .multipleOf(0.01, "Maximum two decimals."),

  theme: z.string(),
});

export type PotsValidationBody = z.infer<typeof validationPotSchema>;
