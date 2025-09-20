import type { NextFunction, Request, Response } from "express";
const port = process.env.PORT || 3000;
import express, { type Application } from "express";
import createHttpError from "http-errors";
import { about, echo, health, index } from "@/routes/index";

var app = express() as Application;

// Middleware básico
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get("/", index);
app.get("/health", health);
app.get("/about", about);
app.post("/echo", echo);

// catch 404 and forward to error handler
app.use(function (_req: Request, res: Response, next: NextFunction) {
  next(createHttpError(404));
});

// error handler
app.use(function (err: any, req: Request, res: Response, next: NextFunction) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json({ error: err.message || "Internal Server Error" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

export default app;
