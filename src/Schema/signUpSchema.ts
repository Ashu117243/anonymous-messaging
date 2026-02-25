import { z } from "zod";

export const usernameValidation = z
  .string()
  .min(4, "username must be at least 4 characters")
  .max(20, "username must not be more than 20 characters");

export const signupSchema = z.object({
  username: usernameValidation,
  email: z.string().email({ message: "invalid email address" }),
  password: z
    .string()
    .min(8, { message: "password atleast 8 char" })
    .max(30, "password can not be more than 30 characters"),
});
