Rodar backend + Postgres via Docker Compose

1) Verifique as variáveis de ambiente em `backend/.env.docker`.

2) Subir os serviços (na raiz do repositório):

```bash
docker compose -f docker-compose.yml up -d --build
```

3) Verificar status e logs:

```bash
docker compose -f docker-compose.yml ps
docker compose -f docker-compose.yml logs --tail 200 backend
```

4) Parar e remover containers e volumes de dados:

```bash
docker compose -f docker-compose.yml down --volumes
```

Notas:
- `backend/.env.docker` define `DATABASE_URL` apontando para o serviço `postgres` (hostname `postgres`).
- Em produção preferível rodar `npm run build` e `node dist/server.js` em uma imagem otimizada.
