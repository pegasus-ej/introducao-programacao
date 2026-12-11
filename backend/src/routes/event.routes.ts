import { Router } from "express";
import {
  getEventById,
  getEvents,
  patchEvent,
} from "../controllers/event.controller.js";

export const eventRoutes = Router();
eventRoutes.get("/", getEvents);
eventRoutes.get("/:id", getEventById);
eventRoutes.patch("/:id", patchEvent);
// TODO (capacitação): adicionar eventRoutes.post("/", createEvent) após implementar o cadastro.
