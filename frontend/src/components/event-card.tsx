import type { Event } from "../types";
import { dateLabel, timeLabel } from "../lib/utils";
import { Badge, Button, Card } from "./ui";
export function EventCard({
  event,
  onDetails,
}: {
  event: Event;
  onDetails: (event: Event) => void;
}) {
  const d = new Date(event.starts_at);
  return (
    <Card
      className={`event-card ${event.status === "cancelled" ? "cancelled" : ""}`}
    >
      <div className="event-top">
        <Badge className={`cat-${event.category.toLowerCase()}`}>
          {event.category}
        </Badge>
        {event.status === "cancelled" && (
          <Badge className="cat-cancelled">Cancelado</Badge>
        )}
      </div>
      <div className="event-date">
        <span>
          {new Intl.DateTimeFormat("pt-BR", { month: "short" })
            .format(d)
            .replace(".", "")}
        </span>
        <strong>{String(d.getDate()).padStart(2, "0")}</strong>
      </div>
      <div className="event-info">
        <h3>{event.title}</h3>
        <p>{event.description || "Sem descrição."}</p>
        <div className="meta">
          <span>▦ {dateLabel(event.starts_at)}</span>
          <span>◷ {timeLabel(event.starts_at)}</span>
          <span>⌖ {event.location}</span>
        </div>
        <div className="details">
          <Button variant="ghost" onClick={() => onDetails(event)}>
            Ver detalhes ↗
          </Button>
        </div>
      </div>
    </Card>
  );
}
