# CRUD de Funcionários

Desafio técnico: aplicação web para cadastrar, listar, editar e excluir funcionários.
Backend em Node.js + Express, banco MongoDB, frontend em Angular + Bootstrap.

## Tecnologias

- **Node.js 26 + Express 5** — API REST
- **MongoDB + Mongoose** — banco e validações
- **Angular 22** — frontend (standalone, signals, Reactive Forms)
- **Bootstrap 5 + ng-bootstrap** — estilos e modais
- **Moment.js** — cálculos e formatação de datas (exigência do desafio)
- **Caddy** — proxy reverso
- **Docker Compose** — sobe tudo com um comando

## Como rodar com Docker (mais fácil)

Pré-requisito: Docker com Compose.

```bash
docker compose up -d --build
```

Pronto. Acesse:

- **Aplicação:** <http://localhost>
- **Admin do banco (Mongo Express):** <http://localhost:8081> (login: user / pass)

Para parar tudo:

```bash
docker compose down
```

**ATENÇÃO**: `docker compose down -v` apaga **também os dados do banco**. Use só se quiser
recriar tudo do zero.

## Como rodar em modo desenvolvimento (com hot reload)

Pré-requisitos: Docker + Node.js 23.6+ (a API roda TypeScript direto).

```bash
# 1. Sobe só o banco
docker compose up -d mongo mongo-express

# 2. API
cd api
cp .env.example .env
npm install
npm run dev

# 3. Frontend (em outro terminal)
cd web
npm install
npm start
```

Acesse <http://localhost:4200>.

## Variáveis de ambiente

A API lê `api/.env` (copie de `api/.env.example`):

```
API_PORT=3000
MONGO_URI=mongodb://genyo:desafio@localhost:27017/desafio-genyo
```

Rodando pelo Compose, o `MONGO_URI` é definido automaticamente (o host do banco
é `mongo`, o nome do serviço). O `.env` nunca é versionado.

## Endpoints

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | `/api/funcionarios` | Lista (ordenada por admissão, mais antiga primeiro) |
| POST | `/api/funcionarios` | Cria |
| GET | `/api/funcionarios/:id` | Busca um |
| PUT | `/api/funcionarios/:id` | Atualiza |
| DELETE | `/api/funcionarios/:id` | Exclui |

## Funcionalidades

- [x] Cadastro com modal de confirmação antes de salvar
- [x] Listagem ordenada por data de admissão, com editar e excluir
- [x] Mensagem quando não há funcionários cadastrados
- [x] Edição com formulário preenchido automaticamente
- [x] Exclusão com modal identificando o funcionário
- [x] Cálculo automático de dias trabalhados (só quando há data de demissão)
- [x] Cálculo automático de horas trabalhadas por dia (ex.: "8h 30min")
- [x] Validações no frontend **e** no backend:
  - nome obrigatório e sem números
  - campos obrigatórios preenchidos
  - demissão não pode ser anterior à admissão
  - hora fim não pode ser anterior à hora início
  - periodicidade: Mensal, Bimestral, Trimestral, Semestral ou Anual

## Decisões técnicas (resumo)

- **Datas como texto ISO** (`"YYYY-MM-DD"`): evita bugs de fuso horário e
  compara/ordena de forma confiável. Mesmo formato dos inputs do navegador.
- **Validação em duas camadas**: o formulário valida para dar feedback rápido;
  o Mongoose valida de novo antes de gravar. Dados inválidos nunca chegam ao
  banco.
- **Usuário dedicado no banco** (`genyo`, criado pelo `db/01-init.js`): a API não
  usa o root do MongoDB. Menos privilégio, menos risco.
- **Moment.js** foi escolha do enunciado — em produção preferiria `dayjs`.
- **Modais com ng-bootstrap**: os dados entram via `componentInstance`; só salva
  se o modal fechar com "Confirmar".
- **Angular sem SSR**: para um CRUD interno, SSR não agrega e simplifica o build.

## Seed (dados de exemplo)

O `db/01-init.js` cria o usuário do banco, a collection e popula com dados
fictícios. Ele roda **só na primeira vez**.
Para rodar de novo: `docker compose down -v && docker compose up -d`.

## Considerações finais

Me diverti muito fazendo este desafio, espero que gostem!
