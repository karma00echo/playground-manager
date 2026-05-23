# 🏟️ Playground Manager · 操场管理系统

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

**一个轻量、易部署的校园操场预约与管理平台**

A lightweight, easy-to-deploy campus playground reservation & management platform.

</div>

---

## ✨ 功能特性 / Features

| 功能 | 说明 |
|------|------|
| 🗓️ 场地预约 | 学生/教师在线预约操场时段，实时查看占用情况 |
| 👥 用户管理 | 管理员统一管理用户账号、权限分级 |
| 🔧 设备管理 | 运动器材登记、借还记录、维修报备 |
| 💰 计费管理 | 灵活配置收费规则，自动生成账单 |
| 📊 数据统计 | 使用率、预约趋势等多维度可视化报表 |

---

## 🛠️ 技术栈 / Tech Stack

```
后端 Backend   ──  Spring Boot 3.x · MyBatis-Plus · MySQL 8.0
前端 Frontend  ──  Vue 3 · Element Plus · Vite
鉴权 Auth      ──  Sa-Token / JWT
缓存 Cache     ──  Redis
```

---

## 🚀 快速开始 / Quick Start

### 环境要求 / Prerequisites

- JDK 17+
- Node.js 18+
- MySQL 8.0+
- Redis 6.0+

### 1. 克隆仓库 / Clone

```bash
git clone https://github.com/your-username/playground-manager.git
cd playground-manager
```

### 2. 数据库初始化 / Database Setup

```bash
mysql -u root -p < sql/init.sql
```

修改 `backend/src/main/resources/application.yml` 中的数据库连接信息。

### 3. 启动后端 / Start Backend

```bash
cd backend
./mvnw spring-boot:run
# 服务默认运行在 http://localhost:8080
```

### 4. 启动前端 / Start Frontend

```bash
cd frontend
npm install
npm run dev
# 页面默认运行在 http://localhost:5173
```

---

## 📁 项目结构 / Project Structure

```
playground-manager/
├── backend/                  # Spring Boot 后端
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/playground/
│   │   │   │       ├── controller/   # 控制层
│   │   │   │       ├── service/      # 业务层
│   │   │   │       ├── mapper/       # 数据层
│   │   │   │       └── entity/       # 实体类
│   │   │   └── resources/
│   │   │       └── application.yml   # 配置文件
│   └── pom.xml
├── frontend/                 # Vue 3 前端
│   ├── src/
│   │   ├── views/            # 页面组件
│   │   ├── components/       # 通用组件
│   │   ├── api/              # 接口封装
│   │   ├── store/            # 状态管理
│   │   └── router/           # 路由配置
│   └── package.json
├── sql/
│   └── init.sql              # 数据库初始化脚本
├── docs/                     # 项目文档 / 截图
├── .github/
│   ├── workflows/            # CI/CD 流水线
│   └── ISSUE_TEMPLATE/       # Issue 模板
└── README.md
```

---

## 📸 截图 / Screenshots

> 可在 `docs/screenshots/` 目录下放置系统截图

---

## 🤝 贡献 / Contributing

欢迎提交 Issue 和 Pull Request！请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

Feel free to open issues and pull requests. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

---

## 📄 许可证 / License

本项目基于 [MIT License](./LICENSE) 开源。

This project is open-sourced under the [MIT License](./LICENSE).
