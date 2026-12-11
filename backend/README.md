# Back-end — Mural de Eventos

API REST construída com Node.js, TypeScript, Express e Supabase (PostgreSQL).

## Requisitos

- Node.js 20 ou superior
- npm
- Projeto criado no [Supabase](https://supabase.com/)

## 1. Instalar dependências

Na raiz do repositório:

```bash
cd backend
npm install
```

## 2. Configurar o Supabase

1. Crie um projeto no painel do Supabase.
2. Abra **SQL Editor** e execute o conteúdo de `../supabase/schema.sql` (arquivo localizado na pasta `supabase/` da raiz do repositório).
3. Em **Project Settings → API**, copie a Project URL e a chave secreta (service_role).
4. Copie `.env.example` para `.env` e preencha os valores:

```env
PORT=3333
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://SEU-PROJETO.supabase.co
SUPABASE_SERVICE_ROLE_KEY=COLE_A_CHAVE_SECRETA_AQUI
```

> A chave service_role tem privilégios elevados e ignora as regras de RLS. Ela deve ficar somente no back-end, nunca no React, no Git ou em mensagens públicas. O arquivo `.env` já está no `.gitignore`.

## 3. Executar a API

```bash
npm run dev
```

A API ficará disponível em `http://localhost:3333`. Verifique em `http://localhost:3333/health`.

## Endpoints implementados

| Método | Rota | Descrição |
|---|---|---|
| GET | `/events` | Lista eventos por data de início |
| GET | `/events/:id` | Busca um evento pelo UUID |
| PATCH | `/events/:id` | Cancela o evento enviando `{ "status": "cancelled" }` |

O cadastro `POST /events` foi deixado intencionalmente sem implementação para a capacitação. Os pontos estão marcados com `TODO` no controller, nas rotas, no service e no schema.

## Outros comandos

- `npm run typecheck`: verifica os tipos TypeScript.
- `npm run build`: compila os arquivos para `dist/`.
- `npm start`: executa a versão compilada.

## Estrutura

```text
supabase/
└── schema.sql             # DDL para executar no SQL Editor do Supabase

backend/
├── src/
│   ├── config/            # Variáveis de ambiente e cliente Supabase
│   ├── controllers/       # Entrada HTTP e respostas
│   ├── middlewares/       # Tratamento centralizado de erros
│   ├── routes/            # Rotas da API
│   ├── schemas/            # Validação dos dados
│   ├── services/           # Consultas ao banco
│   ├── types/              # Tipos compartilhados
│   ├── app.ts
│   └── server.ts
├── .env.example
└── package.json
```
