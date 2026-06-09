# home-meal-order

住家饭点餐系统。

## 文档

- [PRD](docs/PRD.md)
- [技术选型](docs/TECH_STACK.md)

## 技术栈

- Monorepo: pnpm workspace
- API: NestJS + TypeORM + PostgreSQL
- 客户端: React + Vite Web/H5
- 店主端: React + Vite
- 测试: Jest, Vitest, Playwright
- Lint/Format: ESLint + Prettier

## 开发

```bash
pnpm install
docker compose -f docker/docker-compose.yml up -d postgres
pnpm dev
```

默认端口：

- API: http://localhost:5089/api/health
- 客户端 H5: http://localhost:1420
- 店主端: http://localhost:1520
- PostgreSQL: localhost:55432
