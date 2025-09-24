import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import urlSchema from "@/schemas/urlSchema";

export function validateUrl() {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      urlSchema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = {
          message: error.message,
        };

        res.status(400).json({ error: "Invalid data", details: errorMessages });
      } else {
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  };
}
