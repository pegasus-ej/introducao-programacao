import { supabase } from "../config/supabase.js";
import type { CreateEventInput, Event } from "../types/event.js";

const TABLE = "events";

export async function listEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("starts_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Event[];
}

export async function findEventById(id: string): Promise<Event | null> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data as Event | null;
}

export async function cancelEvent(id: string): Promise<Event | null> {
  const { data, error } = await supabase
    .from(TABLE)
    .update({ status: "cancelled" })
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data as Event | null;
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  const { data, error } = await supabase
    .from(TABLE)
    .insert({
      title: input.title,
      description: input.description,
      location: input.location,
      starts_at: input.starts_at,
      category: input.category,
    })
    .select("*")
    .single();

  if (error) throw error;
  return data as Event;
}
