import { z } from "zod";

/**
 * Zod schema for validating user registration data
 */
const registerUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(50, { message: "Name must be at most 50 characters long" }),
  age: z
    .number()
    .int()
    .min(0, { message: "Age must be a positive number" })
    .max(120, { message: "Age must be less than 120" })
    .optional(),
  email: z
    .preprocess(
      (value) =>
        typeof value === "string" ? value.toLowerCase().trim() : value,
      z.string().email({ message: "Invalid email address" }),
    ),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(72, { message: "Password must be at most 72 characters long" }) //72 is the maximum length for bcrypt hashing
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^A-Za-z0-9]/, {
      message: "Password must contain at least one special character",
    }),
});

const loginUserSchema = z.object({
  email: z
    .preprocess(
      (value) =>
        typeof value === "string" ? value.toLowerCase().trim() : value,
      z.string().email({ message: "Invalid email address" }),
    ),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
});

export { registerUserSchema, loginUserSchema };
