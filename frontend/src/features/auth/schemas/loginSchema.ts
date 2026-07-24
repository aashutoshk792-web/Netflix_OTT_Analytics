import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .email("Please enter a valid email address.")
        .trim()
        .toLowerCase(),

    password: z
    .string()
    .min(
        8,
        "Password must contain at least 8 characters.",
    )
    .max(
        128,
        "Password cannot exceed 128 characters.",
    )
    .regex(
        /^(?=.*[A-Za-z])(?=.*\d).+$/,
        "Password must contain at least one letter and one number.",
    ),
});

export type LoginFormData = z.infer<
    typeof loginSchema
>;