import type { NextFunction, Request, Response } from "express";
import {
  cancelEvent,
  findEventById,
  listEvents,
} from "../services/event.service.js";
import { cancelEventSchema, eventIdSchema } from "../schemas/event.schema.js";

export async function getEvents(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.status(200).json(await listEvents());
  } catch (error) {
    next(error);
  }
}

export async function getEventById(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsedId = eventIdSchema.safeParse(req.params.id);
    if (!parsedId.success)
      return res.status(400).json({ message: "ID do evento inválido." });
    const event = await findEventById(parsedId.data);
    if (!event)
      return res.status(404).json({ message: "Evento não encontrado." });
    return res.status(200).json(event);
  } catch (error) {
    return next(error);
  }
}

export async function patchEvent(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsedId = eventIdSchema.safeParse(req.params.id);
    if (!parsedId.success)
      return res.status(400).json({ message: "ID do evento inválido." });
    const body = cancelEventSchema.safeParse(req.body);
    if (!body.success)
      return res
        .status(400)
        .json({ message: "Corpo inválido. Envie { status: 'cancelled' }." });
    const event = await cancelEvent(parsedId.data);
    if (!event)
      return res.status(404).json({ message: "Evento não encontrado." });
    return res.status(200).json(event);
  } catch (error) {
    return next(error);
  }
}

// TODO (capacitação): implementar o controller de cadastro (POST /events).
