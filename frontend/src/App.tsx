import { useCallback, useEffect, useMemo, useState } from "react";
import { EventCard } from "./components/event-card";
import { EventForm } from "./components/event-form";
import { Badge, Button, Card, Dialog, DialogContent } from "./components/ui";
import { eventsApi } from "./services/api";
import { dateLabel, timeLabel } from "./lib/utils";
import type { CreateEventInput, Event } from "./types";

const filters = ["Todos", "Workshop", "Palestra", "Integração", "Reunião"];

export default function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selected, setSelected] = useState<Event | null>(null);
  const [filter, setFilter] = useState("Todos");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setEvents(await eventsApi.list());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha ao carregar eventos.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  const visible = useMemo(
    () =>
      events
        .filter((e) => filter === "Todos" || e.category === filter)
        .filter((e) =>
          `${e.title} ${e.description} ${e.location}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at)),
    [events, filter, search],
  );
  const upcoming = events.filter(
    (e) => e.status !== "cancelled" && Date.parse(e.starts_at) >= Date.now(),
  ).length;
  async function details(event: Event) {
    setSelected(event);
    try {
      setSelected(await eventsApi.getById(event.id));
    } catch {
      /* mantém os dados da listagem */
    }
  }

  async function cancel() {
    if (!selected) return;
    try {
      const updated = await eventsApi.cancel(selected.id);
      setEvents((old) => old.map((e) => (e.id === updated.id ? updated : e)));
      setSelected(updated);
      setNotice("Evento cancelado.");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Não foi possível cancelar.");
    }
  }

  async function create(_data: CreateEventInput) {
    // TODO: implementar aqui a chamada eventsApi.create(_data) e atualizar a listagem.
    setNotice(
      "Cadastro ainda não conectado. Vamos implementar essa integração na capacitação.",
    );
  }

  return (
    <div className="shell">
      <header>
        <a className="brand" href="#">
          <span className="brand-icon">▦</span>Pegasus<span>.events</span>
        </a>
        <small>● Comunidade Pegasus</small>
      </header>
      <main>
        <section className="hero">
          <div>
            <Badge className="hero-badge">✦ CONECTANDO PESSOAS</Badge>
            <h1>
              Ideias ganham vida
              <br />
              quando <em>nos encontramos.</em>
            </h1>
            <p>
              Descubra o que está acontecendo, participe e faça parte dos
              próximos momentos da Pegasus.
            </p>
            <div className="stats">
              <div>
                <strong>{String(events.length).padStart(2, "0")}</strong>
                <small>eventos no mural</small>
              </div>
              <i />
              <div>
                <strong>{String(upcoming).padStart(2, "0")}</strong>
                <small>acontecendo em breve</small>
              </div>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit" />
            <div className="calendar-art">
              ▦<small>JUNTOS</small>
            </div>
            <span className="float f1">✦ novas ideias</span>
            <span className="float f2">↗ novas conexões</span>
          </div>
        </section>
        <section className="layout">
          <div>
            <div className="section-head">
              <div>
                <small>AGENDA DA COMUNIDADE</small>
                <h2>Próximos eventos</h2>
                <p>Tem sempre algo novo acontecendo por aqui.</p>
              </div>
              <Button variant="outline" onClick={() => void load()}>
                ↻ Atualizar
              </Button>
            </div>
            <div className="toolbar">
              <div className="search">
                ⌕{" "}
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar eventos..."
                />
              </div>
              <div className="filters">
                {filters.map((f) => (
                  <button
                    key={f}
                    className={filter === f ? "active" : ""}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            {notice && (
              <div className="notice">
                {notice}
                <button onClick={() => setNotice("")}>×</button>
              </div>
            )}
            {error && (
              <div className="error-box">
                {error}
                <Button variant="outline" onClick={() => void load()}>
                  Tentar novamente
                </Button>
              </div>
            )}
            {loading ? (
              <p className="loading">Carregando eventos...</p>
            ) : visible.length ? (
              <div className="events">
                {visible.map((e) => (
                  <EventCard key={e.id} event={e} onDetails={details} />
                ))}
              </div>
            ) : (
              <Card className="empty">
                <h3>Nenhum evento encontrado</h3>
                <p>Tente mudar os filtros ou buscar outro termo.</p>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSearch("");
                    setFilter("Todos");
                  }}
                >
                  Limpar filtros
                </Button>
              </Card>
            )}
          </div>
          <aside>
            <EventForm onSubmit={create} />
            <Card className="community">
              <small>FAÇA PARTE</small>
              <h3>Mais do que eventos. Experiências.</h3>
              <p>
                Conhecimento, colaboração e boas histórias começam com um
                encontro.
              </p>
              <div className="avatars">
                <b>P</b>
                <b>E</b>
                <b>G</b>
                <span>Uma comunidade em movimento</span>
              </div>
            </Card>
          </aside>
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Pegasus Jr.</span>
        <span>Feito para conectar pessoas ♥</span>
      </footer>
      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent>
          {selected && (
            <div className="detail">
              <Badge>{selected.category}</Badge>
              <h2>{selected.title}</h2>
              <p>{selected.description || "Sem descrição cadastrada."}</p>
              <div className="detail-meta">
                <span>▦ {dateLabel(selected.starts_at)}</span>
                <span>◷ {timeLabel(selected.starts_at)}</span>
                <span>⌖ {selected.location}</span>
              </div>
              {selected.status === "cancelled" ? (
                <Badge className="cat-cancelled">Evento cancelado</Badge>
              ) : (
                <Button variant="danger" onClick={() => void cancel()}>
                  Cancelar evento
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
