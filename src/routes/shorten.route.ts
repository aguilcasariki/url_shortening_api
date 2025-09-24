
import { type NextFunction, type Request, type Response } from "express";
import { validateUrl } from "@/middleware/validateUrls";
import { pool } from "@/config/db";
import { v4 as uuidv4 } from "uuid";

/* POST shorten */
export const shorten = (req: Request, res: Response, next: NextFunction) => {
  const { url } = req.body;
  const shortUrl = `https://t.co/${uuidv4()}`;

  pool.query(
    "INSERT INTO urls (url, short_url) VALUES ($1, $2) RETURNING *",
    [url, shortUrl],
    (err, res) => {
      if (err) {
        console.error("Error inserting URL:", err);
        res.status(500).json({ error: "Internal Server Error" });
      } else {
        res.json({
          message: "URL shortened successfully",
          shortUrl,
          status: "success",
        });
      }
    }
  );