import type { CreateEventInput, Event } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(
      body?.message ?? "Não foi possível concluir a solicitação.",
    );
  }

  if (response.status === 204) return undefined as T;

  return response.json() as Promise<T>;
}

export const eventsApi = {
  list: () => request<Event[]>("/events"),

  getById: (id: string) => request<Event>(`/events/${id}`),

  cancel: (id: string) =>
    request<Event>(`/events/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: "cancelled" }),
    }),

  create: (data: CreateEventInput) =>
    request<Event>("/events", {
      method: "POST",
      body: JSON.stringify({
        ...data,
        starts_at: new Date(data.starts_at).toISOString(),
      }),
    }),
};
