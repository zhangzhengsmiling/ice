# AI 开发测试一体化配置

本仓库提供了一套「AI Agent + Playwright」的最小落地方案：

- **E2E 测试**：`e2e/basic.spec.ts`，配合 `playwright.config.ts` 自动拉起 `examples/basic` 的 dev server 并验证页面渲染、样式与资源。
- **MCP 配置**：`.mcp.json` 已为 Claude Code 注册 Playwright MCP，AI 可以直接驱动真实浏览器调试页面。
- **CI 模板**：`.github/workflows/ci.yml` 中的 `e2e` job 会在 Node 22 上安装 Chromium 并运行 Playwright。

## 常用命令

```bash
yarn test:e2e            # 自动先 build，再跑 Playwright（会启动 dev server）
yarn exec playwright test --ui   # 打开 Playwright UI 调试
yarn exec playwright show-report # 查看 HTML 报告
```

首次在新机器上运行前安装浏览器（CI 中会自动执行）：

```bash
npx playwright install --with-deps chromium
```

如果本机网络下载 Playwright 浏览器较慢，可以复用已安装的 Google Chrome：

```bash
PW_CHANNEL=chrome yarn test:e2e
```

## MCP 配置

### Claude Code

仓库根目录的 `.mcp.json` 会自动被识别，无需额外操作。

### opencode

在项目根目录的 `opencode.json` 中加入：

```json
{
  "mcp": {
    "playwright": {
      "type": "local",
      "command": ["npx", "-y", "@playwright/mcp@latest"],
      "enabled": true
    }
  }
}
```

## 推荐工作流

1. 用 AI Agent 修改代码并补充/更新 `e2e/*.spec.ts`。
2. 通过 Playwright MCP 让 Agent 打开页面、观察 DOM、复现问题。
3. 本地执行 `yarn test:e2e` 验证。
4. 提交 PR，CI 自动跑 `lint` / `test` / `build:example` / `test:e2e`。

## 约定

- 给需要稳定的元素加 `data-testid`，避免依赖易变的文案或样式类名。
- 断言优先用 `toHaveCSS` / `toHaveText` / `toBeVisible` 等 web-first 断言，减少手动 sleep。
