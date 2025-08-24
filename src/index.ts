import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.get("/", function (req: Request, res: Response) {
  res.send("Hello World!");
});

const PORT = process.env.PORT || 8002;

const server = app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
