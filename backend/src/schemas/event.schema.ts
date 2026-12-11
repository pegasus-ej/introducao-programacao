import { z } from "zod";

export const eventIdSchema = z.string().uuid("ID do evento inválido.");
export const cancelEventSchema = z.object({ status: z.literal("cancelled") });

export const createEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "O título deve ter pelo menos 2 caracteres.")
    .max(120, "O título deve ter no máximo 120 caracteres."),
  description: z
    .string()
    .trim()
    .max(2000, "A descrição deve ter no máximo 2000 caracteres.")
    .default(""),
  location: z
    .string()
    .trim()
    .min(2, "O local deve ter pelo menos 2 caracteres.")
    .max(160, "O local deve ter no máximo 160 caracteres."),
  starts_at: z.string().datetime({
    offset: true,
    message: "Informe uma data e hora válidas em formato ISO 8601.",
  }),
  category: z.enum(["Workshop", "Palestra", "Integração", "Reunião", "Outro"]),
});
