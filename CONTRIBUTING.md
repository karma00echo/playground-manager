# 贡献指南 / Contributing Guide

感谢你有意向为 playground-manager 做贡献！🎉

## 开始之前 / Before You Start

1. Fork 本仓库，并 clone 到本地
2. 创建新分支：`git checkout -b feat/your-feature-name`
3. 确保本地能正常启动（参考 README 快速开始）

## 分支规范 / Branch Naming

| 前缀 | 用途 |
|------|------|
| `feat/` | 新功能 |
| `fix/` | Bug 修复 |
| `docs/` | 文档更新 |
| `refactor/` | 代码重构 |
| `test/` | 测试相关 |

## Commit 规范 / Commit Convention

遵循 [Conventional Commits](https://www.conventionalcommits.org/)：

```
feat: 新增场地批量导入功能
fix: 修复预约时间冲突判断逻辑
docs: 更新 README 部署说明
```

## Pull Request 流程 / PR Process

1. 确保所有测试通过：`./mvnw test`（后端）& `npm run build`（前端）
2. 更新相关文档
3. 提交 PR，填写清楚改动说明
4. 等待 Review，根据反馈修改

## 代码风格 / Code Style

- **Java**：遵循 [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)，使用 4 空格缩进
- **Vue/JS**：使用 ESLint + Prettier 格式化，2 空格缩进

---

再次感谢你的贡献！ Thanks for contributing! 🙏
