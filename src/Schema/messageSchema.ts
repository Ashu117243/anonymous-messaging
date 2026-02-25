import { z } from "zod";

export const signInSchema = z.object({
  content: z
    .string()
    .min(3, { message: "messsage should have length atleast 3 characters" })
    .max(300, "message  should not be more than 300 characters"),
});
