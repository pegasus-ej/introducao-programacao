export type EventStatus = "scheduled" | "cancelled";

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  starts_at: string;
  category: string;
  status: EventStatus;
  created_at?: string;
  updated_at?: string;
}

export type CreateEventInput = Pick<
  Event,
  "title" | "description" | "location" | "starts_at" | "category"
>;
