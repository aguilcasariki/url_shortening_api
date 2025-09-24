import { z } from "zod";

const urlSchema = z.object({
  url: z.url(),
});

export default urlSchema;
