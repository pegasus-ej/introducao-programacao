import { z } from "zod";

export const eventIdSchema = z.string().uuid("ID do evento inválido.");
export const cancelEventSchema = z.object({ status: z.literal("cancelled") });

// TODO (capacitação): criar o schema de cadastro para POST /events junto com a integração.
