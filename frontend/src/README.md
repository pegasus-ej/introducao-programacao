# Front-end — Mural de Eventos

Aplicação React + TypeScript + Vite.

## Executar

1. `cd frontend`
2. `npm install`
3. Copie `.env.example` para `.env` e configure `VITE_API_URL` (padrão: `http://localhost:3333`).
4. `npm run dev`
5. Abra http://localhost:5173.

## Scripts
- `npm run build`: verifica os tipos e gera o build de produção.
- `npm run typecheck`: verifica os tipos TypeScript.
- `npm run preview`: pré-visualiza o build.

## API esperada
- `GET /events`: listar eventos.
- `GET /events/:id`: consultar detalhes.
- `PATCH /events/:id`: cancelar evento com `{ "status": "cancelled" }`.

A comunicação de cadastro (`POST /events`) foi deixada intencionalmente sem implementação. O ponto está marcado com `TODO` em `src/App.tsx` e `src/services/api.ts` para ser desenvolvido na capacitação.