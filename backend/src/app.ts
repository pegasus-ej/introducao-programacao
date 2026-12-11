import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { eventRoutes } from "./routes/event.routes.js";
import { errorHandler } from "./middlewares/error-handler.js";

export const app = express();
app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));
app.use("/events", eventRoutes);
app.use(errorHandler);
