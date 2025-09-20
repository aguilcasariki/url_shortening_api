import { type NextFunction, type Request, type Response } from "express";

/* GET home page. */
export const index = (req: Request, res: Response, next: NextFunction) => {
  console.log("Welcome to URL Shortening API");
  res.json({ message: "Welcome to URL Shortening API", status: "success" });
};

/* GET health check */
export const health = (req: Request, res: Response, next: NextFunction) => {
  res.json({
    message: "Server is running!",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};

/* GET about */
export const about = (req: Request, res: Response, next: NextFunction) => {
  res.json({
    app: "URL Shortening API",
    version: "1.0.0",
    description: "A simple API for shortening URLs",
  });
};

/* POST echo - ejemplo de endpoint que recibe datos */
export const echo = (req: Request, res: Response, next: NextFunction) => {
  const { message } = req.body;
  res.json({
    echo: message || "No message provided",
    received_at: new Date().toISOString(),
  });
};
