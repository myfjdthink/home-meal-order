---
name: app-verify
description: 用 Playwright 和 HTTP 探测验收本仓库脚手架与本地应用。当用户说“验证应用”“跑冒烟测试”“app verify”“确认页面能打开”“跑一下应用验收”时使用。该技能会检查 API、客户 H5、店主端，并输出 PASS/FAIL 报告。
---

# app-verify

本技能迁移自 9day-agent-new 的 `chat-debug`，但已改成当前住家饭项目的应用级冒烟验收。它不测试 AI chat，而是验证当前脚手架最核心的三件事：

- API 健康检查可访问。
- 客户 H5 可以打开菜单并完成一次加购。
- 店主端可以打开工作台并切换到库存页。

## 何时使用

- 搭完脚手架后确认应用可用。
- 改了 Vite、NestJS、workspace、端口、Docker 或共享包配置。
- 用户要求“跑一下应用验收 / app verify / 验证本地页面”。

## 前置条件

1. 依赖已安装：`pnpm install`。
2. PostgreSQL 已启动：

   ```bash
   docker compose -f docker/docker-compose.yml up -d postgres
   ```

3. 开发服务已启动。如果没有启动，先使用 `start-dev` 技能或运行：

   ```bash
   pnpm dev
   ```

## 默认验收

优先使用内置脚本：

```bash
node .agents/skills/app-verify/scripts/app-verify.js
```

脚本支持环境变量：

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `API_URL` | `http://localhost:5089` | API 服务地址 |
| `CUSTOMER_URL` | `http://localhost:1420` | 客户 H5 地址 |
| `MERCHANT_URL` | `http://localhost:1520` | 店主端地址 |
| `HEADLESS` | `true` | 是否使用无头浏览器 |
| `SLOW_MO_MS` | `0` | 浏览器动作慢放毫秒数 |

## 严格验收

如果需要确认脚手架测试完整通过，执行：

```bash
pnpm build
pnpm lint
pnpm test
pnpm test:e2e
```

## 汇报要求

汇报时至少包含：

1. API `/api/health` 是否通过。
2. 客户 H5 加购是否通过。
3. 店主端库存页是否通过。
4. 是否执行了 `pnpm build`、`pnpm lint`、`pnpm test`、`pnpm test:e2e`。

如果失败，不要声称修复完成；需要贴出失败命令和关键错误行。
