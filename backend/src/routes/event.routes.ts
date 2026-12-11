import { Router } from "express";
import {
  getEventById,
  getEvents,
  patchEvent,
  postEvent,
} from "../controllers/event.controller.js";

export const eventRoutes = Router();
eventRoutes.get("/", getEvents);
eventRoutes.post("/", postEvent);
eventRoutes.get("/:id", getEventById);
eventRoutes.patch("/:id", patchEvent);
