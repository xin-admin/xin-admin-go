<div align="center">

# XinAdmin Go

**基于 Laravel for Go (`go.laravel.com`) + Inertia.js v3 + React 19 + Ant Design v6 的现代全栈中后台快速开发框架**

[![Go](https://img.shields.io/badge/Go-1.27%2B-00ADD8?logo=go&logoColor=white)](https://go.dev/)
[![Laravel for Go](https://img.shields.io/badge/Laravel%20for%20Go-v0.3-FF2D20?logo=laravel&logoColor=white)](https://laravel.com/go/docs)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-v3-9553E9)](https://inertiajs.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-v6-0170FE?logo=antdesign&logoColor=white)](https://ant.design/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#开源协议)

**简体中文** · [English](./README.en.md)

[官方网站](https://xinadmin.cn) · [在线演示](https://demo.xinadmin.cn) · [PHP 版本 (xin-admin-laravel)](https://github.com/xin-admin/xin-admin-laravel)

</div>

---

## 项目简介

**XinAdmin Go** 是 XinAdmin 的 Go 全栈实现版本，基于 **Laravel for Go (`go.laravel.com`) + Inertia.js v3 + React 19 + Ant Design v6 + Tailwind CSS v4** 构建。项目在保留与 `xin-admin-laravel` 一致的数据表结构、API 契约与前端交互体验的同时，获得 Go 单二进制部署、低内存占用与强类型编译校验的优势。

框架内置**前后台双守卫隔离认证**、**细粒度 RBAC 权限系统**、**四种可实时切换的后台导航布局与主题引擎**，以及基于内置 **Reverb** 服务的 WebSocket 实时通知公告推送，支持 **MySQL** 与 **SQLite** 数据库开箱即用。

## 核心亮点

- **前后台双守卫隔离架构**：前台会员使用框架原生 `auth.Session[models.User]`（挂载于 `/`），后台管理员使用独立会话守卫 `adminauth`（挂载于 `/admin`），模型、会话、路由与重定向完全解耦。
- **单一数据源的 RBAC 权限体系**：以 `support/adminperm` 统一维护全部 53 项权限标识、中文名称与模块权限树；后端通过 `adminauth.Permission(...)` 中间件拦截，前端通过 `useAdminAuth()` 与 `admin-menu.tsx` 控制菜单与操作按钮。
- **现代化后台布局与主题引擎**：支持 **侧边（side）/ 顶部（top）/ 混合（mix）/ 双栏（columns）** 四种导航布局、亮/暗色模式、品牌主色、紧凑密度、圆角风格实时切换，以及移动端抽屉菜单与全局菜单检索。
- **统一表格查询与可复用业务组件**：后端提供 `support/tablequery` 统一处理白名单筛选、字段检索、关键字搜索、安全排序与分页；前端配套 `useAdminTable`、`useDict`、`TableToolbar`、`TableActions`、`DictSelect`、`DictTag`、`AdminSelector`、`FileUploader`、`ImageUploader` 等高复用组件。
- **实时 WebSocket 通知公告**：集成 Laravel for Go 广播能力（`reverb:start`）与 `@laravel/echo-react`，通过私有频道 `admin.notices` 实时推送公告变更至顶栏通知铃铛；未启动 Reverb 时自动记录日志并优雅降级，不阻断业务写入。
- **零外部依赖的快速测试体验**：内置 `mysql.Driver` 与纯 Go `sqlite.Driver` 双驱动支持，生产/开发可直连 MySQL 或 SQLite，测试默认使用内存 SQLite（`sqlite::memory:`）配合 `laraveltest.RefreshDatabase`，秒级完成全套功能测试。

## 内置功能模块

### 管理后台（`/admin`）

| 模块               | 路由                             | 主要能力                                                                                                    |
| :----------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| **认证与个人中心** | `/admin/login`、`/admin/profile` | 管理员邮箱登录（限流保护）、登录日志记录、资料与密码修改、头像上传                                          |
| **仪表盘**         | `/admin/dashboard`               | 后台工作台与核心概览                                                                                        |
| **前台用户管理**   | `/admin/members`                 | 前台会员 CRUD、邮箱验证状态筛选、密码重置、关闭两步验证、Passkeys 数量查看                                  |
| **管理员管理**     | `/admin/users`                   | 管理员 CRUD（软删除、超级管理员删除保护）、重置密码、多角色分配、部门归属                                   |
| **部门管理**       | `/admin/depts`                   | 树形组织架构管理（含子部门删除保护）、部门成员分页查看                                                      |
| **角色管理**       | `/admin/roles`                   | 角色 CRUD（含关联用户删除保护）、启用/停用切换、树形权限分配、角色成员查看                                  |
| **字典管理**       | `/admin/dicts`                   | 数据字典与字典项 CRUD、公开字典全量接口、前端内存缓存与标签/选择器联动                                      |
| **文件管理**       | `/admin/files`                   | 树形文件分组、多类型文件上传、移动/复制/重命名/下载、回收站恢复与彻底清理                                   |
| **站点设置**       | `/admin/configs`                 | 配置分组与动态配置项（支持 Input / TextArea / InputNumber / Switch / Radio / Checkbox）、批量保存与缓存刷新 |
| **通知公告**       | `/admin/notices`                 | 通知与公告 CRUD、批量删除、Reverb 实时推送与顶栏通知铃铛                                                    |
| **组件示例**       | `/admin/demo/components`         | 内置业务组件（表格工具栏、字典组件、上传器、选择器等）交互演示                                              |

### 前台会员端（`/`）

- **账号认证**：注册、登录（限流保护）、退出、忘记/重置密码、邮箱验证与密码确认
- **个人设置**：个人资料更新、修改密码、账号注销、亮/暗色外观主题切换

## 技术栈

| 分类               | 技术 / 工具                                                    | 版本                              |
| :----------------- | :------------------------------------------------------------- | :-------------------------------- |
| **后端框架**       | Go / Laravel for Go (`go.laravel.com`)                         | `1.27+` / `v0.3.0`                |
| **数据库驱动**     | MySQL (`go-sql-driver/mysql`) / SQLite (`modernc.org/sqlite`)  | 内置双驱动                        |
| **全栈桥接**       | Inertia.js (`go.laravel.com/inertia` & `@inertiajs/react`)     | `^3.8`                            |
| **实时通信**       | Laravel Reverb (`reverb:start`) / `@laravel/echo-react`        | `^2.6`                            |
| **前端框架**       | React / TypeScript                                             | `^19.3` / `^5.9`                  |
| **UI 与样式**      | Ant Design / `@ant-design/icons` / `antd-style` / Tailwind CSS | `^6.7` / `^6.3` / `^4.1` / `^4.3` |
| **构建工具**       | Vite+ (`vite-plus`)                                            | `1.8.0`                           |
| **代码质量与测试** | `go test` (`laraveltest`) / `go vet` / `gofmt` / Vite+ Check   | 原生工具链                        |

## 目录结构

```text
.
├── .agents/skills/                   # Laravel for Go 领域开发技能
├── adminauth/                        # 后台管理员独立会话守卫与权限校验中间件
├── bootstrap/
│   └── app.go                        # 应用引导（路由、中间件、数据库驱动、Inertia 共享属性、服务装配）
├── commands/                         # 控制台命令与定时任务调度
├── database/
│   ├── factories/                    # 模型测试工厂（User / Admin / Notice）
│   ├── migrations/                   # 16 个前向数据库迁移（覆盖全部核心与业务表）
│   └── seeders/                      # 初始数据填充（database / admin_system / system_data）
├── events/                           # 广播事件（如 AdminNoticeChanged）
├── handlers/                         # 按资源划分的精简 HTTP Handler 包
│   ├── adminsessions/                # 后台登录与退出
│   ├── adminprofile/                 # 管理员个人中心与登录日志
│   ├── adminusers/                   # 管理员管理
│   ├── admindepts/                   # 部门管理
│   ├── adminroles/                   # 角色与权限分配
│   ├── adminmembers/                 # 前台会员管理
│   ├── admindicts/ & admindictitems/ # 字典与字典项管理
│   ├── adminfilegroups/ & adminfiles/# 文件分组、文件与回收站管理
│   ├── adminsiteconfig/              # 站点配置分组、配置项与公开配置
│   ├── adminnotices/                 # 通知公告管理与广播
│   ├── sessions/ & registrations/    # 前台登录与注册
│   ├── passwords/ & verification/    # 前台密码重置与邮箱验证
│   ├── settingsprofile/ & settingssecurity/ # 前台资料与安全设置
│   └── welcome/                      # 首页欢迎页
├── models/                           # Go 数据模型与关系定义
├── resources/
│   ├── css/app.css                   # Tailwind CSS v4 与 Ant Design 表格样式
│   ├── js/                           # React + TypeScript + Ant Design v6 前端源码
│   │   ├── actions/ & routes/        # 强类型路由与动作辅助模块
│   │   ├── components/admin/         # 后台可复用业务组件
│   │   ├── hooks/                    # useAdminAuth / useAdminTable / useDict / useAppearance 等
│   │   ├── layouts/                  # AdminLayout（4 种布局与主题抽屉）/ AppLayout / SettingsLayout
│   │   ├── lib/admin-http.ts         # 后台统一 HTTP 客户端（fetch + CSRF + 错误提取）
│   │   ├── pages/admin/              # 管理后台页面
│   │   ├── pages/app/                # 前台会员与认证页面
│   │   └── types/                    # TypeScript 共享类型定义
│   └── views/app.html                # Inertia 根 HTML 模板（含暗色模式初始化与 CSRF Meta）
├── routes/
│   ├── web.go                        # 前台与认证路由
│   ├── settings.go                   # 前台用户设置路由
│   ├── admin.go                      # 后台路由（前缀 /admin，名称 admin.*）
│   ├── api.go                        # 无状态 API 路由
│   └── channels.go                   # Reverb 私有频道授权（含 admin.notices）
├── services/                         # 业务服务层（LoginRecordService / SiteConfigService / SysFileService）
├── support/                          # 领域枚举与通用工具（adminperm / filetype / siteconfig / tablequery）
├── tests/
│   ├── tests.go                      # 测试客户端构建（内存 SQLite + RefreshDatabase）
│   └── feature/                      # 全模块 HTTP 功能测试
├── AGENTS.md                         # AI 编程助手项目规范
├── main.go                           # Go 应用入口
└── vite.config.ts                    # Vite+ 构建与 Lint/Format 配置
```

## 快速开始

### 环境要求

- Go `>= 1.27`
- Node.js `>= 22.18`（推荐 `22.x` / `24.x`）与 `pnpm`
- MySQL `>= 8.0` 或 SQLite（无需安装外部数据库服务）

### 安装步骤

```bash
# 1. 下载 Go 与前端依赖
go mod download
pnpm install

# 2. 初始化环境变量并生成应用密钥
cp .env.example .env
go run . key:generate

# 3. 在 .env 中配置数据库连接（二选一）
# MySQL:
#   DATABASE_URL=mysql://root:root@127.0.0.1:3306/xinadmin
# SQLite:
#   DATABASE_URL=sqlite:storage/database.sqlite

# 4. 执行数据库迁移并填充初始数据
go run . migrate
go run . db:seed
```

> 如本地安装了 `laravel` CLI，可将上述 `go run .` 替换为 `laravel`。

### 启动开发服务

```bash
# 同时启动 Go 热重载服务（Air）、队列 Worker 与 Vite+ 前端开发服务器
pnpm run dev

# （可选）如需启用通知公告 WebSocket 实时推送，请在 .env 中配置：
#   BROADCAST_CONNECTION=reverb
#   REVERB_APP_ID / REVERB_APP_KEY / REVERB_APP_SECRET
# 然后在另一个终端启动内置 Reverb 服务：
go run . reverb:start
```

### 默认测试账号

运行 `go run . db:seed` 后会自动初始化以下账号：

| 入口                    | 角色 / 说明                | 邮箱                  | 密码       |
| :---------------------- | :------------------------- | :-------------------- | :--------- |
| 管理后台 `/admin/login` | 超级管理员（拥有全部权限） | `admin@example.com`   | `password` |
| 管理后台 `/admin/login` | 财务角色（RBAC 权限演示）  | `finance@example.com` | `password` |
| 前台登录 `/login`       | 普通前台用户               | `test@example.com`    | `password` |

## 常用命令

```bash
# 开发与生产构建
pnpm run dev                 # 启动 Go 服务 + Queue Worker + Vite+ 开发服务器
pnpm run build               # 前端生产构建
pnpm run build:ssr           # 前端生产构建（含 SSR）
go build -o app .            # 编译 Go 生产可执行文件（Windows 为 app.exe）

# 数据库与路由工具
go run . migrate             # 执行数据库迁移
go run . migrate:fresh       # 清空并重建全部数据表
go run . db:seed             # 填充初始演示数据
go run . route:list          # 查看已注册的全部路由

# 代码规范、类型检查与测试
gofmt -w .                   # Go 代码格式化
go vet ./...                 # Go 静态检查
go test -v ./...             # 运行全套 Go 功能测试
pnpm run types:check         # TypeScript 类型检查 (tsc --noEmit)
pnpm run check               # Vite+ Lint & Format 检查
pnpm run check:fix           # 自动修复前端格式与 Lint 问题
```

## 开源协议

本项目基于 [MIT License](./LICENSE.md) 开源，可免费用于个人与商业项目。
