# Transpinfo - Back-end (Node.js + Express)

Visão
Back-end RESTful para o protótipo Transpinfo (estilo app de transporte). Projeto educativo com estrutura MVC, autenticação JWT e Postgres.

Requisitos
- Node.js >= 16
- PostgreSQL

Setup (local)
1. Clone o repositório
```bash
git clone <repo-url>
cd transpinfo-backend
```
2. Copie variáveis de ambiente
```bash
cp .env.example .env
# edite .env com seus valores
```
3. Crie o banco e importe o schema e seeds
```bash
# no terminal (ajuste usuário/banco conforme .env)
psql -U seu_usuario -d transpinfo_db -f schema.sql
psql -U seu_usuario -d transpinfo_db -f seed.sql
```
4. Instale dependências
```bash
npm install
```
5. Rodar localmente
```bash
npm run dev
# ou
npm start
```

Endpoints principais
- POST /api/auth/register — registra usuário
- POST /api/auth/login — autentica usuário (retorna JWT)
- GET /api/routes — lista rotas
- GET /api/routes/:id — detalhes da rota (paradas)
- GET /api/buses/nearby?lat=&lng=&radius_km= — onibus por proximidade
- GET /api/buses/:busId/eta?stopId= — ETA do ônibus para a parada

Todos endpoints que precisam de autenticação exigem header:

Authorization: Bearer <token>

Scripts úteis
- npm run dev — inicia com nodemon (dev)
- npm start — inicia produção (node server.js)

Observações
- Não comitar .env com segredos reais.
- .env.example contém variáveis necessárias.

