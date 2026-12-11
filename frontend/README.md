# Front-end — Mural de Eventos

Interface web do projeto Mural de Eventos, desenvolvida com **React**, **TypeScript** e **Vite**.

Este guia explica como preparar o ambiente, entender a configuração do Vite e executar o front-end localmente.

## 1. Antes de começar

<<<<<<< Updated upstream
Você precisa ter instalado:

- **Node.js** (recomendamos a versão 20 LTS).
- **npm**, que é instalado junto com o Node.js.
- **Git**, para clonar o repositório.
- Um editor de código, como o Visual Studio Code.

Para conferir se Node.js e npm estão instalados, abra o terminal e execute:

```bash
node -v
npm -v
```

Os dois comandos devem exibir números de versão. Se algum deles não for reconhecido, instale o Node.js pelo site oficial: https://nodejs.org/.

## 2. Entendendo o Vite

O **Vite** é a ferramenta responsável por executar o ambiente de desenvolvimento do front-end e gerar a versão otimizada da aplicação para publicação.

Neste projeto, ele já está instalado como dependência e configurado. **Você não precisa criar outro projeto Vite, instalar o Vite globalmente ou configurar tudo do zero.** Basta instalar as dependências do projeto e executar os comandos deste guia.

Alguns arquivos importantes:

- `package.json`: lista as bibliotecas utilizadas e os comandos disponíveis.
- `vite.config.ts`: configura o Vite. Aqui já estão registrados os plugins do React e do Tailwind CSS, além da porta `5173`.
- `index.html`: página HTML inicial carregada pelo navegador.
- `src/main.tsx`: ponto de entrada que inicializa a aplicação React.
- `src/App.tsx`: componente principal da aplicação.

Quando executamos `npm run dev`, o npm procura o script `dev` definido no `package.json` e inicia o servidor de desenvolvimento do Vite.

## 3. Baixando as dependências

No terminal, acesse a pasta do front-end:

```bash
cd frontend
```

Se você ainda estiver na pasta raiz do repositório, esse comando é suficiente. Em seguida, instale as dependências:

```bash
npm install
```

O npm lê o `package.json` e baixa as bibliotecas necessárias, como React, Vite e TypeScript. Ele também cria a pasta `node_modules`, que não precisa ser adicionada ao Git.

> **Atenção:** execute os próximos comandos dentro da pasta `frontend`, onde está o arquivo `package.json` desta aplicação.

## 4. Configurando a URL do back-end

O front-end precisa saber em qual endereço a API está sendo executada.

Na pasta `frontend`, existe o arquivo `.env.example`, que serve como modelo. Crie uma cópia dele com o nome `.env`.

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

**Linux / macOS (terminal):**

```bash
cp .env.example .env
```

Abra o arquivo `.env`. Ele deve conter:

```env
VITE_API_URL=http://localhost:3333
```

Essa variável informa ao front-end o endereço-base da API. O valor acima corresponde à configuração local esperada para o back-end deste projeto.

Se você executar o back-end em outra porta ou endereço, atualize esse valor para corresponder ao endereço real da API.

**Importante:** variáveis utilizadas pelo Vite no front-end precisam começar com `VITE_`. Não coloque senhas, chaves privadas ou a chave `service_role` do Supabase nesse arquivo: tudo que é incluído no front-end pode ficar acessível no navegador.

## 5. Iniciando a aplicação

Com as dependências instaladas e o arquivo `.env` configurado, execute:

```bash
npm run dev
```

O Vite iniciará o servidor de desenvolvimento. No terminal, será exibido um endereço semelhante a:

```
Local: http://localhost:5173/
```

Abra esse endereço no navegador para visualizar o Mural de Eventos.

Mantenha o terminal aberto enquanto estiver trabalhando. Para encerrar o servidor, pressione `Ctrl + C`.

> **Atenção:** para carregar eventos e realizar operações na API, o back-end também precisa estar em execução. Consulte o [README do back-end](../backend/README.md) para iniciá-lo.

## 6. Comandos disponíveis

Execute os comandos abaixo dentro da pasta `frontend`:

| Comando | Para que serve |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run typecheck` | Verifica os tipos do TypeScript. |
| `npm run build` | Verifica os tipos e gera a versão de produção na pasta `dist`. |
| `npm run preview` | Executa uma prévia local da versão gerada pelo build. |

Para conferir se a aplicação está pronta para ser publicada, execute:

```bash
npm run build
```

## 7. Problemas comuns

**O comando `npm` ou `node` não é reconhecido**

O Node.js provavelmente não está instalado ou não foi adicionado ao PATH do sistema. Instale-o e abra um novo terminal.

**O endereço `localhost:5173` não abre**

Confira se o comando `npm run dev` continua em execução e se o terminal não apresentou erros. Se a porta estiver ocupada, o Vite poderá informar outro endereço disponível.

**A página abre, mas os eventos não aparecem ou as ações falham**

Confira se o back-end está em execução e se `VITE_API_URL` no arquivo `.env` aponta para o endereço correto. Depois de alterar o `.env`, reinicie o servidor do Vite.

**O comando `npm run build` apresenta erros**

Leia as mensagens exibidas no terminal. Elas indicam os arquivos e, geralmente, as linhas que precisam ser verificadas.

## 8. Escopo preparado para a capacitação

A aplicação já possui integração com a API para:

- Listar eventos (`GET /events`).
- Consultar os detalhes de um evento (`GET /events/:id`).
- Cancelar um evento (`PATCH /events/:id`).

O cadastro de eventos está preparado na interface, mas sua comunicação com a API (`POST /events`) permanece intencionalmente sem implementação. Essa integração será desenvolvida durante a capacitação.
=======
## Scripts

- `npm run build`: valida os tipos e gera o build.
- `npm run typecheck`: verifica os tipos.

A listagem, consulta de detalhes e cancelamento usam a API. O cadastro via `POST /events` permanece intencionalmente sem implementação para ser feito durante a capacitação.
>>>>>>> Stashed changes
