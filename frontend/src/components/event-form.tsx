import { useState, type FormEvent } from "react";
import type { CreateEventInput } from "../types";
import { Button, Card } from "./ui";
const empty: CreateEventInput = {
  title: "",
  description: "",
  location: "",
  starts_at: "",
  category: "Workshop",
};
export function EventForm({
  onSubmit,
}: {
  onSubmit: (data: CreateEventInput) => Promise<void>;
}) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  function change(key: keyof CreateEventInput, value: string) {
    setForm((old) => ({ ...old, [key]: value }));
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim() || !form.starts_at) {
      setError("Preencha título, local e data.");
      return;
    }
    setError("");
    await onSubmit(form);
  }
  return (
    <Card className="form-card">
      <div className="form-title">
        <span className="form-icon">✦</span>
        <div>
          <h3>Tem um evento?</h3>
          <p>Compartilhe com a comunidade.</p>
        </div>
      </div>
      <form onSubmit={submit}>
        <label>
          Título
          <input
            value={form.title}
            onChange={(e) => change("title", e.target.value)}
            placeholder="Ex.: Workshop de React"
          />
        </label>
        <label>
          Descrição
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => change("description", e.target.value)}
            placeholder="Conte um pouco sobre o evento..."
          />
        </label>
        <div className="form-row">
          <label>
            Categoria
            <select
              value={form.category}
              onChange={(e) => change("category", e.target.value)}
            >
              {["Workshop", "Palestra", "Integração", "Reunião", "Outro"].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Data e hora
            <input
              type="datetime-local"
              value={form.starts_at}
              onChange={(e) => change("starts_at", e.target.value)}
            />
          </label>
        </div>
        <label>
          Local
          <input
            value={form.location}
            onChange={(e) => change("location", e.target.value)}
            placeholder="Ex.: Sala de reuniões"
          />
        </label>
        {error && <p className="error">{error}</p>}
        <Button type="submit">＋ Enviar evento</Button>
        <small className="hint">
          O envio será conectado à API durante a capacitação.
        </small>
      </form>
    </Card>
  );
}
