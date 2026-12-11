# Front-end — Mural de Eventos

Aplicação React + TypeScript + Vite.

## Executar

1. `cd frontend`
2. `npm install`
3. Copie `.env.example` para `.env` e configure `VITE_API_URL`.
4. `npm run dev`
5. Acesse http://localhost:5173.

## Scripts
- `npm run build`: valida os tipos e gera o build.
- `npm run typecheck`: verifica os tipos.

A listagem, consulta de detalhes e cancelamento usam a API. O cadastro via `POST /events` permanece intencionalmente sem implementação para ser feito durante a capacitação.