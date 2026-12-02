import * as z from "zod";

export const loginValidationSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
// export const loginValidationSchema = z.object({
//   email: z.email(),
//   password: z
//     .string()
//     .min(8, "The password is too short.")
//     .regex(/[A-Z]/, "Include at least one uppercase letter")
//     .regex(/[a-z]/, "Include at least one lowercase letter")
//     .regex(/[0-9]/, "Include at least one number")
//     .regex(/[^A-Za-z0-9]/, "Include at least one special character"),
// });

export type LoginValues = z.infer<typeof loginValidationSchema>;
