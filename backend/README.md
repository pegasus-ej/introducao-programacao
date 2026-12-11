# Back-end — Mural de Eventos

API REST do Mural de Eventos, construída com **Node.js, TypeScript, Express e Supabase (PostgreSQL)**.

Este projeto já contém a estrutura da API, a conexão com o Supabase, validações, tratamento de erros e operações de consulta/cancelamento. Durante a capacitação, o cadastro de eventos (`POST /events`) será implementado em conjunto pelos participantes.

## Sumário

- [1. O que você precisa instalar](#1-o-que-você-precisa-instalar)
- [2. Entendendo a estrutura do projeto](#2-entendendo-a-estrutura-do-projeto)
- [3. Instalando as dependências](#3-instalando-as-dependências)
- [4. Criando e configurando o projeto Supabase](#4-criando-e-configurando-o-projeto-supabase)
- [5. Configurando as variáveis de ambiente](#5-configurando-as-variáveis-de-ambiente)
- [6. Executando a API](#6-executando-a-api)
- [7. Conhecendo os endpoints](#7-conhecendo-os-endpoints)
- [8. Entendendo o fluxo de uma requisição](#8-entendendo-o-fluxo-de-uma-requisição)
- [9. Scripts disponíveis](#9-scripts-disponíveis)
- [10. Problemas comuns](#10-problemas-comuns)

## 1. O que você precisa instalar

Antes de começar, tenha instalado:

- **Node.js 20 ou superior** — ambiente que permite executar JavaScript/TypeScript no servidor.
- **npm** — gerenciador de pacotes instalado junto com o Node.js.
- **Git** — para clonar o repositório.
- **Editor de código** — recomendamos o Visual Studio Code.
- **Conta no Supabase** — serviço que disponibiliza o banco de dados PostgreSQL.

Para conferir se Node.js e npm estão disponíveis, execute no terminal:

```bash
node --version
npm --version
```

Se os comandos retornarem versões, a instalação está disponível. Caso contrário, instale o Node.js pelo site oficial: https://nodejs.org/.

## 2. Entendendo a estrutura do projeto

Na raiz do repositório, o back-end está dentro da pasta `backend/`. Os scripts SQL usados para criar o banco ficam na pasta `supabase/`.

```text
introducao-programacao/
├── supabase/
│   └── schema.sql
│
└── backend/
    ├── src/
    │   ├── config/
    │   │   ├── env.ts
    │   │   └── supabase.ts
    │   ├── controllers/
    │   │   └── event.controller.ts
    │   ├── middlewares/
    │   │   └── error-handler.ts
    │   ├── routes/
    │   │   └── event.routes.ts
    │   ├── schemas/
    │   │   └── event.schema.ts
    │   ├── services/
    │   │   └── event.service.ts
    │   ├── types/
    │   │   └── event.ts
    │   ├── app.ts
    │   └── server.ts
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── tsconfig.json
```

**O papel de cada parte:**

| Arquivo/pasta | Responsabilidade |
|---|---|
| `config/env.ts` | Carrega e valida as variáveis de ambiente com Zod |
| `config/supabase.ts` | Cria o cliente que conecta a API ao Supabase |
| `controllers/` | Recebe requisições HTTP e monta as respostas |
| `routes/` | Define os caminhos e métodos HTTP disponíveis |
| `schemas/` | Valida os dados recebidos pela API |
| `services/` | Contém as operações e regras de acesso aos dados |
| `middlewares/` | Centraliza o tratamento de erros |
| `app.ts` | Configura o Express, CORS, JSON, rotas e health check |
| `server.ts` | Inicia o servidor HTTP |
| `supabase/schema.sql` | Cria a tabela e os recursos necessários no PostgreSQL |

A separação ajuda a manter cada arquivo com uma responsabilidade clara. Por exemplo, a rota encaminha a requisição ao controller, e o controller utiliza o service para consultar ou alterar os dados.

## 3. Instalando as dependências

Abra um terminal na raiz do repositório e entre na pasta do back-end:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

O npm lê o arquivo `package.json` e instala as bibliotecas necessárias.

**Principais dependências:**

| Biblioteca | Para que serve |
|---|---|
| Express | Criar o servidor e organizar as rotas HTTP |
| @supabase/supabase-js | Conectar a aplicação ao Supabase |
| Zod | Validar dados e variáveis de ambiente |
| dotenv | Carregar configurações do arquivo `.env` |
| cors | Controlar quais origens podem acessar a API |
| TypeScript | Adicionar tipagem estática ao JavaScript |
| tsx | Executar TypeScript durante o desenvolvimento |

Não é necessário instalar essas bibliotecas uma por uma: o comando `npm install` instala o que já está declarado no projeto.

## 4. Criando e configurando o projeto Supabase

O Supabase oferece um banco de dados PostgreSQL gerenciado. A API deste repositório utiliza o Supabase como banco; o navegador não se conecta diretamente ao banco.

### 4.1 Criar o projeto

1. Acesse https://supabase.com/ e entre na sua conta.
2. Crie uma organização, caso seja solicitado.
3. Clique para criar um novo projeto.
4. Informe o nome do projeto, defina uma senha forte para o banco e selecione uma região.
5. Aguarde a criação do projeto terminar.

Guarde a senha do banco em um local seguro. Ela não é a mesma coisa que a chave de API usada pela aplicação.

### 4.2 Criar a tabela executando o script SQL

1. Abra o projeto criado no painel do Supabase.
2. Acesse **SQL Editor** no menu lateral.
3. Abra o arquivo `supabase/schema.sql`, que está na raiz deste repositório.
4. Copie todo o conteúdo do arquivo.
5. Cole no SQL Editor e execute o script.
6. Confira no **Table Editor** se a tabela `events` foi criada.

O script prepara:

- A tabela `public.events`, com os campos necessários para os eventos.
- Identificador UUID e datas preenchidos automaticamente.
- Restrições para garantir campos obrigatórios e valores válidos.
- Índices para consultas por data e status.
- Uma função e uma trigger para atualizar `updated_at` em alterações.
- Row Level Security (RLS) habilitado, sem políticas de acesso público.

**Importante:** não é necessário criar a tabela manualmente pelo Table Editor se você executou o script SQL. O DDL já faz essa configuração.

### 4.3 Localizar as credenciais da API

No painel do Supabase, abra as configurações do projeto e procure a área **API** (em algumas versões da interface, as chaves podem aparecer em **API Keys**).

Você precisará de:

- **Project URL** — endereço do projeto Supabase.
- **Secret key / service_role** — chave secreta usada exclusivamente pelo servidor.

Os nomes exibidos no painel podem variar conforme a versão da interface. Utilize a chave secreta de servidor indicada para uso seguro no back-end.

> **Segurança:** a chave `service_role`/secret tem privilégios elevados e pode ignorar as regras de RLS. Nunca coloque essa chave no React, em variáveis `VITE_*`, no GitHub, em capturas de tela ou em mensagens públicas. Cada pessoa deve usar suas próprias credenciais locais.

## 5. Configurando as variáveis de ambiente

O projeto utiliza variáveis de ambiente para receber as credenciais e configurações sem deixá-las diretamente no código.

Dentro da pasta `backend/`, existe o arquivo `.env.example`, que serve como modelo. Crie uma cópia com o nome `.env`.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**Linux/macOS:**

```bash
cp .env.example .env
```

Abra o arquivo `.env` e preencha os valores:

```env
PORT=3333
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://SEU-PROJETO.supabase.co
SUPABASE_SERVICE_ROLE_KEY=COLE_A_CHAVE_SECRETA_AQUI
```

| Variável | O que preencher |
|---|---|
| `PORT` | Porta em que a API será executada. Neste projeto, usamos `3333` |
| `FRONTEND_URL` | Endereço do front-end autorizado pelo CORS |
| `SUPABASE_URL` | Project URL copiada no painel do Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Chave secreta de servidor copiada no painel |

Confira se não ficaram espaços antes ou depois dos valores e se as credenciais correspondem ao mesmo projeto Supabase.

O arquivo `.env` está no `.gitignore` e não deve ser enviado ao repositório. O arquivo que pode ser versionado é apenas o `.env.example`, sem credenciais reais.

A aplicação utiliza Zod para validar as configurações ao iniciar. Se uma variável obrigatória estiver ausente ou inválida, o servidor exibirá uma mensagem de erro e não iniciará.

## 6. Executando a API

Certifique-se de estar dentro da pasta `backend/` e execute:

```bash
npm run dev
```

O servidor será iniciado em:

```text
http://localhost:3333
```

Para verificar se a API está ativa, abra no navegador:

http://localhost:3333/health

A resposta esperada é:

```json
{
  "status": "ok"
}
```

Esse endpoint é um health check: uma rota simples para confirmar que o servidor está respondendo. Ele não testa, por si só, se a conexão com o banco está funcionando.

Para encerrar o servidor, volte ao terminal e pressione **Ctrl + C**.

## 7. Conhecendo os endpoints

A API possui as seguintes rotas:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/events` | Lista os eventos, ordenados pela data de início |
| GET | `/events/:id` | Busca um evento pelo seu UUID |
| PATCH | `/events/:id` | Atualiza o status do evento para cancelado |
| POST | `/events` | Será implementado durante a capacitação |

### Listar eventos

**Requisição:**

```http
GET http://localhost:3333/events
```

Retorna uma lista de eventos ordenada por `starts_at`.

### Consultar um evento

**Requisição:**

```http
GET http://localhost:3333/events/UUID_DO_EVENTO
```

Substitua `UUID_DO_EVENTO` pelo identificador de um evento existente.

### Cancelar um evento

**Requisição:**

```http
PATCH http://localhost:3333/events/UUID_DO_EVENTO
Content-Type: application/json
```

**Corpo JSON:**

```json
{
  "status": "cancelled"
}
```

O cancelamento é lógico: o registro permanece no banco, mas seu status passa a ser `cancelled`.

### Cadastrar um evento — atividade da capacitação

O endpoint `POST /events` está intencionalmente pendente. Durante a prática, vamos construir o fluxo de cadastro: validar os dados recebidos, implementar a operação de inserção no banco e conectar o formulário do React a essa rota.

Os pontos que precisam ser completados estão sinalizados com `TODO` nos arquivos de rotas, controller, service e schema.

## 8. Entendendo o fluxo de uma requisição

Quando o front-end solicita a lista de eventos, o caminho percorrido é:

1. O React envia uma requisição HTTP para a API.
2. O Express recebe a requisição e direciona para a rota correspondente.
3. O controller coordena o processamento e chama o service.
4. O service utiliza o cliente Supabase para consultar o PostgreSQL.
5. O resultado retorna ao controller.
6. A API responde ao React com os dados em JSON.
7. O React utiliza a resposta para atualizar a interface.

**Visão simplificada:**

```text
React (front-end)
      |
      | HTTP / JSON
      v
Express (rotas)
      |
      v
Controller
      |
      v
Service
      |
      | Supabase JS
      v
PostgreSQL (Supabase)
```

A chave secreta do Supabase fica apenas no servidor. O front-end conhece somente a URL pública da nossa API, configurada separadamente no projeto React.

## 9. Scripts disponíveis

Os comandos abaixo devem ser executados dentro da pasta `backend/`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor em modo de desenvolvimento, reiniciando quando os arquivos mudam |
| `npm run typecheck` | Verifica os tipos TypeScript sem gerar arquivos |
| `npm run build` | Compila o projeto TypeScript para a pasta `dist/` |
| `npm start` | Executa a versão compilada em `dist/` |

Para testar a compilação:

```bash
npm run typecheck
npm run build
```

Depois de gerar a compilação, você pode iniciar a versão compilada com:

```bash
npm start
```

## 10. Problemas comuns

### O servidor informa que faltam variáveis de ambiente

- Confira se o arquivo se chama exatamente `.env`.
- Verifique se ele está dentro da pasta `backend/`.
- Confira se todas as variáveis obrigatórias foram preenchidas.
- Não deixe os valores de exemplo, como `SEU-PROJETO` ou `COLE_A_CHAVE_SECRETA_AQUI`.

### Erro ao conectar ou consultar o Supabase

- Confira se `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` pertencem ao mesmo projeto.
- Verifique se o projeto Supabase terminou de ser criado.
- Confira se o script `supabase/schema.sql` foi executado.
- Verifique se a tabela `public.events` aparece no Table Editor.

### Erro de CORS no navegador

- Confira se `FRONTEND_URL` corresponde exatamente ao endereço em que o front-end está sendo executado.
- No ambiente local padrão deste projeto, o endereço é `http://localhost:5173`.
- Se o front-end estiver em outra porta, atualize a variável e reinicie a API.

### A porta 3333 já está em uso

Outro processo pode estar utilizando a porta configurada. Encerre o processo ou altere `PORT` no arquivo `.env`. Se alterar a porta, lembre-se de atualizar também a URL da API no front-end.

### A rota de cadastro não funciona

Isso é esperado neste momento: `POST /events` será implementada durante a capacitação. As rotas de listagem, consulta e cancelamento já estão preparadas.

---

## Próximo passo

Com o banco criado, as variáveis configuradas e a API em execução, podemos iniciar o front-end e acompanhar a comunicação entre as duas aplicações.

Consulte também o [README do front-end](../frontend/README.md).
