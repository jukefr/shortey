# shortey

Backend API for a URL shortener built with NestJS, Prisma, and PostgreSQL. Pairs with the [shortey-front](https://github.com/jukefr/shortey-front) Next.js frontend.

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square)](https://github.com/jukefr/shortey/blob/main/LICENSE)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/cmoswipe)

## What it does

- User signup and JWT authentication (`src/auth/`, `src/user/`).
- Create, look up, and delete short links (`src/link/`).
- PostgreSQL persistence managed through Prisma (`prisma/schema.prisma`).

## API routes

- `POST /auth/signup`, `POST /auth/signin`
- `GET /users/me` (JWT required)
- `GET /link/:short`
- `POST /link`, `DELETE /link/:id` (JWT required)

See `test/app.e2e-spec.ts` for full request and response payloads.

## Run locally

Requires Node.js and Docker (for PostgreSQL).

```bash
git clone https://github.com/jukefr/shortey.git
cd shortey
npm install
docker compose up -d dev-db
npm run prisma:dev:migrate
npm run start:dev
```

## Tests

```bash
npm run test:e2e
```

## License

AGPL-3.0-or-later. See [LICENSE](./LICENSE).
