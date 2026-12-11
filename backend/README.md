# Back-end — Mural de Eventos

API REST do Mural de Eventos, construída com **Node.js, TypeScript, Express e Supabase (PostgreSQL)**.

Este projeto contém a estrutura da API, a conexão com o Supabase, validações, tratamento de erros e operações de consulta, cancelamento e cadastro de eventos.

## 1. O que você precisa instalar

- **Node.js 20 ou superior** — ambiente que executa JavaScript/TypeScript no servidor.
- **npm** — gerenciador de pacotes instalado junto com o Node.js.
- **Git** e um editor de código, como o Visual Studio Code.
- **Conta no [Supabase](https://supabase.com/)** — serviço que disponibiliza o banco PostgreSQL.

Confira as instalações no terminal:

```bash
node --version
npm --version
```

Se necessário, instale o Node.js pelo [site oficial](https://nodejs.org/).

## 2. Entendendo as tecnologias e a estrutura

| Tecnologia | Papel no projeto |
|---|---|
| Node.js | Executa o código JavaScript no servidor. |
| TypeScript | Adiciona tipagem e ajuda a identificar erros durante o desenvolvimento. |
| Express | Cria o servidor HTTP e organiza as rotas da API. |
| Supabase JS | Permite que o back-end consulte e altere dados no PostgreSQL. |
| Zod | Valida dados recebidos e variáveis de ambiente. |
| dotenv | Carrega configurações do arquivo `.env`. |
| cors | Controla quais origens podem acessar a API. |
| tsx | Executa TypeScript durante o desenvolvimento e reinicia o servidor ao detectar alterações. |

O projeto já está inicializado e configurado. Não é necessário criar outro projeto Node.js nem instalar TypeScript globalmente.

### Principais arquivos

| Arquivo/pasta | Responsabilidade |
|---|---|
| `package.json` | Dependências e comandos do projeto. |
| `tsconfig.json` | Configura a verificação e compilação do TypeScript. |
| `src/config/env.ts` | Carrega e valida variáveis de ambiente com Zod. |
| `src/config/supabase.ts` | Cria o cliente de conexão com o Supabase. |
| `src/routes/` | Define os caminhos e métodos HTTP. |
| `src/controllers/` | Recebe requisições e monta respostas. |
| `src/services/` | Executa as operações e regras de acesso aos dados. |
| `src/schemas/` | Define validações dos dados. |
| `src/middlewares/` | Centraliza o tratamento de erros. |
| `src/app.ts` | Configura Express, CORS, JSON, rotas e health check. |
| `src/server.ts` | Inicializa o servidor HTTP. |

Estrutura resumida:

```text
introducao-programacao/
├── supabase/
│   └── schema.sql
└── backend/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middlewares/
    │   ├── routes/
    │   ├── schemas/
    │   ├── services/
    │   ├── types/
    │   ├── app.ts
    │   └── server.ts
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── tsconfig.json
```

## 3. Instalando as dependências

Na raiz do repositório, entre na pasta do back-end:

```bash
cd backend
npm install
```

O npm lê o `package.json` e instala as bibliotecas necessárias na pasta `node_modules`. Não é preciso instalar Express, TypeScript ou as demais bibliotecas individualmente: elas já estão declaradas no projeto.

## 4. Criando e configurando o projeto Supabase

O Supabase oferece um banco PostgreSQL gerenciado. Nesta aplicação, o navegador não acessa o banco diretamente: o React conversa com a API, e o back-end acessa o Supabase.

### 4.1 Criar o projeto

1. Acesse [Supabase](https://supabase.com/) e entre na sua conta.
2. Crie uma organização, caso seja solicitado.
3. Crie um novo projeto.
4. Informe o nome, defina uma senha forte para o banco e escolha uma região.
5. Aguarde a criação do projeto terminar.

Guarde a senha do banco em local seguro. Ela não é a mesma coisa que a chave de API usada pela aplicação.

### 4.2 Criar a tabela executando o script SQL

1. Abra o projeto no painel do Supabase.
2. Acesse **SQL Editor** no menu lateral.
3. Abra o arquivo `supabase/schema.sql`, localizado na raiz deste repositório.
4. Copie todo o conteúdo, cole no SQL Editor e execute.
5. Confira no **Table Editor** se a tabela `events` foi criada.

O script prepara a tabela `public.events`, seus campos, chave primária, restrições, valores padrão, índices, função e trigger para atualizar `updated_at`, além de habilitar RLS.

**Não é necessário criar a tabela manualmente pelo Table Editor:** o DDL já faz essa configuração.

### 4.3 Localizar as credenciais

No painel do Supabase, abra as configurações do projeto e procure a área **API** (em algumas versões, as chaves aparecem em **API Keys**).

Você precisará de:

- **Project URL:** endereço do projeto Supabase.
- **Secret key / service_role:** chave secreta destinada ao servidor.

Os nomes e a localização podem variar conforme a versão do painel. Utilize a chave secreta indicada para uso no back-end.

> **Segurança:** a chave secreta/service_role possui privilégios elevados e pode ignorar as regras de RLS. Nunca a coloque no React, em variáveis `VITE_*`, no GitHub, em capturas de tela ou em mensagens públicas. Cada participante deve utilizar suas próprias credenciais locais.

## 5. Configurando as variáveis de ambiente

As credenciais e configurações ficam em variáveis de ambiente, evitando que senhas sejam escritas diretamente no código.

Dentro de `backend/`, existe o arquivo `.env.example`. Crie uma cópia chamada `.env`.

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

**Linux/macOS:**

```bash
cp .env.example .env
```

Abra o arquivo `.env` e preencha:

```env
PORT=3333
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://SEU-PROJETO.supabase.co
SUPABASE_SERVICE_ROLE_KEY=COLE_A_CHAVE_SECRETA_AQUI
```

| Variável | Significado |
|---|---|
| `PORT` | Porta em que o servidor Express será executado. |
| `FRONTEND_URL` | Endereço do front-end autorizado pelo CORS. |
| `SUPABASE_URL` | Project URL copiada no painel do Supabase. |
| `SUPABASE_SERVICE_ROLE_KEY` | Chave secreta usada pelo back-end para acessar o Supabase. |

Substitua os valores de exemplo pelas informações reais do seu projeto. Confira se a URL e a chave pertencem ao mesmo projeto.

O arquivo `.env` está no `.gitignore` e não deve ser enviado ao GitHub. O `.env.example` pode ser versionado porque contém apenas os nomes das configurações e valores ilustrativos.

O arquivo `src/config/env.ts` utiliza Zod para validar as configurações quando a aplicação inicia. Se uma variável obrigatória estiver ausente ou inválida, o servidor informa os campos que precisam ser conferidos e não inicia.

## 6. Executando a API

Certifique-se de estar dentro da pasta `backend/` e execute:

```bash
npm run dev
```

O servidor ficará disponível em:

```text
http://localhost:3333
```

Para verificar se está respondendo, acesse:

```text
http://localhost:3333/health
```

A resposta esperada é:

```json
{
  "status": "ok"
}
```

Essa rota é um *health check*: confirma que o servidor está respondendo, mas não garante, sozinha, que a conexão com o banco está funcionando.

O comando `npm run dev` utiliza `tsx watch`, que acompanha alterações nos arquivos TypeScript e reinicia o servidor automaticamente. Para encerrar, volte ao terminal e pressione **Ctrl + C**.

Mantenha o terminal do back-end aberto enquanto utiliza o front-end: a interface depende da API para carregar e atualizar os eventos.

## 7. Conhecendo os endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/events` | Lista os eventos ordenados pela data de início. |
| GET | `/events/:id` | Busca um evento pelo UUID. |
| PATCH | `/events/:id` | Atualiza o status do evento para cancelado. |
| POST | `/events` | Cadastra um novo evento. |

### Listar eventos

```http
GET http://localhost:3333/events
```

Retorna os eventos ordenados por `starts_at`.

### Consultar um evento

```http
GET http://localhost:3333/events/UUID_DO_EVENTO
```

Substitua `UUID_DO_EVENTO` pelo identificador de um evento existente.

### Cancelar um evento

```http
PATCH http://localhost:3333/events/UUID_DO_EVENTO
Content-Type: application/json
```

Corpo da requisição:

```json
{
  "status": "cancelled"
}
```

O cancelamento é lógico: o registro continua no banco, mas seu status passa a ser `cancelled`.

### Cadastrar um evento

```http
POST http://localhost:3333/events
Content-Type: application/json
```

Corpo da requisição:

```json
{
  "title": "Workshop de React",
  "description": "Introdução aos componentes e hooks.",
  "location": "Sala de reuniões",
  "starts_at": "2027-01-20T18:00:00.000Z",
  "category": "Workshop"
}
```

O campo `starts_at` deve ser enviado em formato ISO 8601 com informação de fuso horário. O back-end valida os campos com Zod e retorna `201 Created` com o evento salvo, incluindo o identificador e os campos gerados pelo banco. Em caso de dados inválidos, retorna `400 Bad Request` com os erros por campo.

## 8. Entendendo o fluxo de uma requisição

Quando o front-end solicita a lista de eventos, o caminho é:

1. O React envia uma requisição HTTP para a API.
2. O Express recebe a requisição e direciona para a rota correspondente.
3. O controller coordena o processamento e chama o service.
4. O service utiliza o cliente Supabase para consultar o PostgreSQL.
5. O resultado retorna ao controller.
6. A API responde ao React com os dados em JSON.
7. O React utiliza a resposta para atualizar a interface.

Visão simplificada:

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

A chave secreta do Supabase fica apenas no servidor. O front-end conhece somente o endereço da nossa API.

## 9. Scripts disponíveis

Execute os comandos dentro da pasta `backend/`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor em desenvolvimento, com reinicialização automática. |
| `npm run typecheck` | Verifica os tipos TypeScript sem gerar arquivos. |
| `npm run build` | Compila o projeto para a pasta `dist/`. |
| `npm start` | Executa a versão compilada do servidor. |

Para verificar os tipos e compilar:

```bash
npm run typecheck
npm run build
```

Depois da compilação, execute:

```bash
npm start
```

O comando `npm start` depende da compilação anterior, pois executa o arquivo gerado em `dist/server.js`.

## 10. Problemas comuns

### O servidor informa que faltam variáveis de ambiente

- Confira se o arquivo se chama exatamente `.env`.
- Verifique se ele está dentro da pasta `backend/`.
- Confira se todas as variáveis obrigatórias foram preenchidas.
- Substitua os valores de exemplo pelas credenciais reais.

### Erro ao conectar ou consultar o Supabase

- Confira se `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` pertencem ao mesmo projeto.
- Verifique se o projeto terminou de ser criado.
- Confira se o script `supabase/schema.sql` foi executado.
- Verifique se a tabela `public.events` aparece no Table Editor.

### Erro de CORS no navegador

- Confira se `FRONTEND_URL` corresponde exatamente ao endereço em que o front-end está rodando.
- O endereço local padrão deste projeto é `http://localhost:5173`.
- Se o front-end estiver em outra porta, atualize a variável e reinicie a API.

### A porta 3333 já está em uso

Outro processo pode estar utilizando a porta. Encerre esse processo ou altere `PORT` no `.env`. Se mudar a porta, atualize também a URL da API no front-end.

### A rota de cadastro não funciona

Confira se o back-end está em execução, se as variáveis do Supabase estão corretas e se a tabela `public.events` foi criada com o script SQL. Se a API retornar `400`, revise os campos informados; a resposta apresenta os erros de validação.

---

## Escopo preparado para a capacitação

**Já implementado:**
- Estrutura do servidor Express com TypeScript.
- Validação das variáveis de ambiente com Zod.
- Configuração do cliente Supabase.
- Consulta e listagem de eventos.
- Consulta de evento por identificador.
- Cancelamento e cadastro de eventos.
- Validação dos dados de cadastro com Zod.
- Tratamento centralizado de erros.
- Rota de verificação `/health`.

**Configuração necessária para executar em outro ambiente:**
- Criar ou selecionar um projeto no Supabase.
- Executar o script SQL `supabase/schema.sql`.
- Configurar as credenciais no arquivo `.env`.
- Iniciar o back-end e o front-end conforme os respectivos READMEs.

Consulte também o [README do front-end](../frontend/README.md).
