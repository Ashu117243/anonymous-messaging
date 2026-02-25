import { z } from "zod";

export const verifySchema = z
  .string()
  .length(6, { message: "lenght can not be more or less than 6 digits" });
