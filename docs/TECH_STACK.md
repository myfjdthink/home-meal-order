# 技术选型

日期：2026-06-09

## 1. 参考项目

本项目参考 `myfjdthink/9day-agent-new` 的稳定工程组合：

- Monorepo：pnpm workspace，目录按 `apps/*` 拆分。
- 后端：NestJS + TypeORM + PostgreSQL。
- 前端：React + TypeScript + Vite + Tailwind CSS。
- 管理端：React Router + TanStack Query + axios。
- 后端测试：Jest + ts-jest，接口测试使用 supertest。
- 前端测试：Vitest + Testing Library + jsdom。
- E2E：Playwright。
- Lint/Format：ESLint flat config + Prettier。

参考项目目前使用 TypeORM `synchronize: true` 自动同步表结构。住家饭项目早期可以沿用该方式加快开发，但进入可用 MVP 后需要切换到正式 migration，尤其是订单、库存、账单相关表。

## 2. 当前项目选型

| 层级 | 选型 |
| --- | --- |
| 包管理 | pnpm |
| Monorepo | pnpm workspace |
| 语言 | TypeScript |
| 后端框架 | NestJS |
| ORM | TypeORM |
| 数据库 | PostgreSQL |
| 客户端首发 | React + Vite Web/H5 |
| 店主端 | React + Vite Web |
| 路由 | react-router-dom |
| 店主端数据请求 | TanStack Query + axios |
| 样式 | Tailwind CSS 4 + 少量应用级 CSS |
| 共享类型 | `packages/shared` |
| 共享 UI | `packages/ui` |
| 后端单元测试 | Jest + ts-jest |
| 后端接口测试 | supertest |
| 前端测试 | Vitest + Testing Library + jsdom |
| E2E | Playwright |
| Lint | ESLint 9 flat config |
| Format | Prettier 3 |

## 3. 仓库结构

```txt
home-meal-order/
  apps/
    api/             # NestJS API
    customer-web/    # 客户点餐 Web/H5
    merchant-web/    # 店主 Web 管理端
  packages/
    config/          # 共享 tsconfig 等工程配置
    shared/          # 领域类型、状态枚举、mock 数据
    ui/              # React 共享 UI 组件
  docs/
    PRD.md
    TECH_STACK.md
```

## 4. 客户端与小程序策略

当前仓库只承载 Web/H5 客户端。后续微信小程序独立建仓，原因：

- 小程序工程链路、发布流程、登录授权和平台限制与 Web/H5 不同。
- 当前阶段优先打通点餐业务闭环，Web/H5 验证速度更快。
- 独立仓库可以避免小程序端构建约束影响 Web 与后端迭代。

小程序后续复用：

- 后端 API。
- 订单、菜单、库存等领域模型。
- `packages/shared` 中稳定后的类型与枚举，可通过包发布或复制生成方式同步。

## 5. 开发命令

```bash
pnpm install
pnpm dev
pnpm lint
pnpm test
pnpm build
```

本地 PostgreSQL 可通过 Docker 启动：

```bash
docker compose -f docker/docker-compose.yml up -d postgres
```

本项目本地 PostgreSQL 默认映射到 `localhost:55432`，避免与机器上已有的 5432 端口数据库冲突。
