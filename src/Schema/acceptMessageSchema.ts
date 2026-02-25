import { z } from "zod";

export const acceptMessaggeSchmea = z.object({
  acceptMessagge: z.boolean(),
});
