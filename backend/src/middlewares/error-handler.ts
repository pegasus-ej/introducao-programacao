import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error("Erro na API:", error);
  return res.status(500).json({ message: "Erro interno do servidor." });
};
