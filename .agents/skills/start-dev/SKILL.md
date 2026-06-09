---
name: start-dev
description: 启动本仓库开发环境时使用。适用于用户要求“启动项目”“跑 dev”“打开本地服务”“start dev”。该技能会启动 PostgreSQL 和 monorepo dev 服务，并报告 API、客户 H5、店主端访问地址。
---

# 启动开发环境

本技能用于启动住家饭点餐系统的本地开发环境。

## 流程

1. 在仓库根目录执行。
2. 如依赖未安装，先运行 `pnpm install`。
3. 启动本地 PostgreSQL：

   ```bash
   docker compose -f docker/docker-compose.yml up -d postgres
   ```

4. 启动全部开发服务：

   ```bash
   pnpm dev
   ```

5. 等待三个服务就绪，并报告本地访问地址：
   - API: `http://localhost:5089/api/health`
   - 客户 H5: `http://localhost:1420`
   - 店主端: `http://localhost:1520`
   - PostgreSQL: `localhost:55432`

## 验证

启动后至少执行一次：

```bash
curl -s http://localhost:5089/api/health
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:1420
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:1520
```

## 排障

- 如果 API 数据库连接失败，先确认 `home-meal-order-postgres` 容器在运行，并且端口是 `55432`。
- 如果前端端口被占用，先查明旧进程，不要随手杀掉无关项目进程。
- 如果 `pnpm install` 被 pnpm build approval 阻塞，确认 [pnpm-workspace.yaml](../../../pnpm-workspace.yaml) 中保留了 `allowBuilds` 配置。
