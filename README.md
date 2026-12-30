# Sandesh Pantha portfolio

Develop: `npm ci && npm run dev`. Build: `npm run build`. Edit content in `src/data.ts` and `src/main.tsx`.

Deploy: `docker compose -p portfolio up -d --build --wait`, then open http://SERVER:8099.

A push to `main` builds on GitHub, then deploys on your self-hosted runner (it needs Docker access). Keep the repository private, or require approval for outside pull requests: a public repo with a self-hosted runner can let others run code on your server. Stop any old container using port 8099 first.

Rollback: `TAG=<earlier-commit-sha> docker compose -p portfolio up -d --no-build --wait`, using an image still on the server (`docker images portfolio`).
# portfolio-
