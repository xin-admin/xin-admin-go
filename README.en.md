<div align="center">

# XinAdmin Go

**A Modern Full-Stack Enterprise Admin & Application Framework Built with Laravel for Go (`go.laravel.com`), Inertia.js v3, React 19, and Ant Design v6**

[![Go](https://img.shields.io/badge/Go-1.27%2B-00ADD8?logo=go&logoColor=white)](https://go.dev/)
[![Laravel for Go](https://img.shields.io/badge/Laravel%20for%20Go-v0.3-FF2D20?logo=laravel&logoColor=white)](https://laravel.com/go/docs)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-v3-9553E9)](https://inertiajs.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-v6-0170FE?logo=antdesign&logoColor=white)](https://ant.design/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)

[简体中文](./README.md) · **English**

[Website](https://xinadmin.cn) · [Live Demo](https://demo.xinadmin.cn) · [PHP Edition (xin-admin-laravel)](https://github.com/xin-admin/xin-admin-laravel)

</div>

---

## Overview

**XinAdmin Go** is the Go full-stack implementation of XinAdmin, built on **Laravel for Go (`go.laravel.com`) + Inertia.js v3 + React 19 + Ant Design v6 + Tailwind CSS v4**. While maintaining the same database schema, API contracts, and frontend user experience as `xin-admin-laravel`, it brings the benefits of Go's single-binary deployment, low memory footprint, and strong compile-time type safety.

Out of the box, XinAdmin Go ships with **dual-guard isolated authentication**, a **fine-grained RBAC permission system**, a **4-mode admin layout and live theme engine**, and **WebSocket real-time notice broadcasting** powered by the built-in **Reverb** server, with first-class support for both **MySQL** and **SQLite**.

## Key Highlights

- **Dual-Guard Isolation**: Frontend members use the framework's native `auth.Session[models.User]` (mounted at `/`), while backend administrators use a dedicated `adminauth` session guard (mounted at `/admin`) with fully decoupled models, sessions, routes, and redirects.
- **Single-Source-of-Truth RBAC**: All 53 permission keys, labels, and module permission trees are maintained centrally in `support/adminperm`. Enforced on the backend via the `adminauth.Permission(...)` middleware and on the frontend via `useAdminAuth()` and `admin-menu.tsx`.
- **Flexible Admin Layout & Theme Engine**: Switch live between **Side (`side`), Top (`top`), Mix (`mix`), and Columns (`columns`)** navigation layouts, light/dark appearance, primary brand colors, compact density, border-radius presets, mobile drawer navigation, and global menu search.
- **Unified Table Queries & Reusable Admin Components**: The backend provides `support/tablequery` for whitelisted filtering, field queries, keyword search, safe sorting, and pagination; the frontend pairs it with reusable building blocks including `useAdminTable`, `useDict`, `TableToolbar`, `TableActions`, `DictSelect`, `DictTag`, `AdminSelector`, `FileUploader`, and `ImageUploader`.
- **Real-Time WebSocket Notices**: Integrates Laravel for Go's built-in broadcasting (`reverb:start`) with `@laravel/echo-react` to push announcement updates over the private `admin.notices` channel directly to the header notification bell—gracefully logging and falling back when Reverb is not running locally without blocking writes.
- **Zero-Dependency Fast Testing**: Dual database drivers (`mysql.Driver` and pure-Go `sqlite.Driver`) let you run MySQL or SQLite in development and production, while the full feature test suite runs in seconds against in-memory SQLite (`sqlite::memory:`) with `laraveltest.RefreshDatabase`.

## Built-in Modules

### Admin Panel (`/admin`)

| Module             | Route(s)                         | Capabilities                                                                                                                 |
| :----------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| **Auth & Profile** | `/admin/login`, `/admin/profile` | Rate-limited admin email login, login audit logs, profile & password updates, avatar upload                                  |
| **Dashboard**      | `/admin/dashboard`               | Admin workbench and core overview                                                                                            |
| **Members**        | `/admin/members`                 | Frontend user CRUD, email verification status filtering, password reset, disable 2FA, passkey count inspection               |
| **Admin Users**    | `/admin/users`                   | Admin CRUD (soft deletes & super-admin delete protection), password reset, multi-role & department assignment                |
| **Departments**    | `/admin/depts`                   | Hierarchical department tree management (with child-node delete protection) and paginated member listing                     |
| **Roles & RBAC**   | `/admin/roles`                   | Role CRUD (with assigned-user delete protection), status toggling, permission tree assignment, role member listing           |
| **Dictionaries**   | `/admin/dicts`                   | Dictionary & item CRUD, public full-dictionary endpoint, shared client-side cache (`useDict`), `<DictSelect>` & `<DictTag>`  |
| **File Manager**   | `/admin/files`                   | Tree file groups, multi-type uploads, move/copy/rename/download, recycle bin restore & permanent purge                       |
| **Site Config**    | `/admin/configs`                 | Config groups & typed fields (`Input`, `TextArea`, `InputNumber`, `Switch`, `Radio`, `Checkbox`), batch save & cache refresh |
| **Notices**        | `/admin/notices`                 | Notice & announcement CRUD, batch delete, real-time Reverb push & header notification bell                                   |
| **Component Demo** | `/admin/demo/components`         | Interactive showcase of built-in admin UI components (table toolbar, dictionary inputs, uploaders, selectors, etc.)          |

### Member Portal (`/`)

- **Authentication**: Registration, rate-limited login, logout, forgot/reset password, email verification, and password confirmation
- **Account Settings**: Profile updates, password changes, account deletion, and light/dark appearance preferences

## Tech Stack

| Layer                 | Technology                                                     | Version                           |
| :-------------------- | :------------------------------------------------------------- | :-------------------------------- |
| **Backend**           | Go / Laravel for Go (`go.laravel.com`)                         | `1.27+` / `v0.3.0`                |
| **Database Drivers**  | MySQL (`go-sql-driver/mysql`) / SQLite (`modernc.org/sqlite`)  | Built-in dual drivers             |
| **Full-Stack Bridge** | Inertia.js (`go.laravel.com/inertia` & `@inertiajs/react`)     | `^3.8`                            |
| **Real-Time**         | Laravel Reverb (`reverb:start`) / `@laravel/echo-react`        | `^2.6`                            |
| **Frontend**          | React / TypeScript                                             | `^19.3` / `^5.9`                  |
| **UI & Styling**      | Ant Design / `@ant-design/icons` / `antd-style` / Tailwind CSS | `^6.7` / `^6.3` / `^4.1` / `^4.3` |
| **Build Tooling**     | Vite+ (`vite-plus`)                                            | `1.8.0`                           |
| **Testing & QA**      | `go test` (`laraveltest`) / `go vet` / `gofmt` / Vite+ Check   | Native toolchains                 |

## Directory Structure

```text
.
├── .agents/skills/                   # Laravel for Go domain development skills
├── adminauth/                        # Dedicated admin session guard & permission middleware
├── bootstrap/
│   └── app.go                        # App bootstrap (routes, middleware, DB drivers, Inertia shared props, services)
├── commands/                         # Console commands and scheduled tasks
├── database/
│   ├── factories/                    # Model test factories (User / Admin / Notice)
│   ├── migrations/                   # 16 forward-only migrations covering all core & business tables
│   └── seeders/                      # Initial data seeders (database / admin_system / system_data)
├── events/                           # Broadcast events (e.g., AdminNoticeChanged)
├── handlers/                         # Lean, resource-oriented HTTP handler packages
│   ├── adminsessions/                # Admin login & logout
│   ├── adminprofile/                 # Admin profile & login logs
│   ├── adminusers/                   # Admin user management
│   ├── admindepts/                   # Department management
│   ├── adminroles/                   # Role & permission management
│   ├── adminmembers/                 # Frontend member management
│   ├── admindicts/ & admindictitems/ # Dictionary & dictionary item management
│   ├── adminfilegroups/ & adminfiles/# File groups, files & recycle bin management
│   ├── adminsiteconfig/              # Site config groups, items & public config
│   ├── adminnotices/                 # Notice management & broadcasting
│   ├── sessions/ & registrations/    # Member login & registration
│   ├── passwords/ & verification/    # Member password reset & email verification
│   ├── settingsprofile/ & settingssecurity/ # Member profile & security settings
│   └── welcome/                      # Landing page
├── models/                           # Go database models & relationships
├── resources/
│   ├── css/app.css                   # Tailwind CSS v4 & Ant Design table styles
│   ├── js/                           # React + TypeScript + Ant Design v6 frontend source
│   │   ├── actions/ & routes/        # Strongly typed route & action helpers
│   │   ├── components/admin/         # Reusable admin UI components
│   │   ├── hooks/                    # useAdminAuth / useAdminTable / useDict / useAppearance, etc.
│   │   ├── layouts/                  # AdminLayout (4 modes + theme drawer) / AppLayout / SettingsLayout
│   │   ├── lib/admin-http.ts         # Unified admin HTTP client (fetch + CSRF + error extraction)
│   │   ├── pages/admin/              # Admin panel Inertia pages
│   │   ├── pages/app/                # Member portal & auth pages
│   │   └── types/                    # Shared TypeScript definitions
│   └── views/app.html                # Root Inertia HTML template (dark mode init & CSRF meta)
├── routes/
│   ├── web.go                        # Member & auth routes
│   ├── settings.go                   # Member settings routes
│   ├── admin.go                      # Admin routes (/admin prefix, admin.* names)
│   ├── api.go                        # Stateless API routes
│   └── channels.go                   # Reverb private channel authorization (incl. admin.notices)
├── services/                         # Domain services (LoginRecordService / SiteConfigService / SysFileService)
├── support/                          # Domain enums & shared utilities (adminperm / filetype / siteconfig / tablequery)
├── tests/
│   ├── tests.go                      # Test harness setup (in-memory SQLite + RefreshDatabase)
│   └── feature/                      # Full-module HTTP feature test suite
├── AGENTS.md                         # Project guidelines for AI coding assistants
├── main.go                           # Go application entry point
└── vite.config.ts                    # Vite+ build, lint & format configuration
```

## Quick Start

### Prerequisites

- Go `>= 1.27`
- Node.js `>= 22.18` (`22.x` / `24.x` recommended) and `pnpm`
- MySQL `>= 8.0` or SQLite (no external database server required)

### Installation

```bash
# 1. Install Go and frontend dependencies
go mod download
pnpm install

# 2. Configure environment variables and generate the application key
cp .env.example .env
go run . key:generate

# 3. Configure the database connection in .env (choose one)
# MySQL:
#   DATABASE_URL=mysql://root:root@127.0.0.1:3306/xinadmin
# SQLite:
#   DATABASE_URL=sqlite:storage/database.sqlite

# 4. Run database migrations and seed initial demo data
go run . migrate
go run . db:seed
```

> If you have the `laravel` CLI installed locally, you can replace `go run .` with `laravel` in the commands above.

### Running Locally

```bash
# Start Go hot-reload server (Air), Queue Worker, and Vite+ dev server concurrently
pnpm run dev

# (Optional) To enable real-time WebSocket notices, configure in .env:
#   BROADCAST_CONNECTION=reverb
#   REVERB_APP_ID / REVERB_APP_KEY / REVERB_APP_SECRET
# Then start the built-in Reverb server in another terminal:
go run . reverb:start
```

### Default Seeded Accounts

After running `go run . db:seed`, the following demo accounts are created automatically:

| Portal                     | Role / Purpose                   | Email                 | Password   |
| :------------------------- | :------------------------------- | :-------------------- | :--------- |
| Admin Panel `/admin/login` | Super Admin (full permissions)   | `admin@example.com`   | `password` |
| Admin Panel `/admin/login` | Finance Admin (scoped RBAC demo) | `finance@example.com` | `password` |
| Member Portal `/login`     | Standard Member                  | `test@example.com`    | `password` |

## Common Commands

```bash
# Development & production builds
pnpm run dev                 # Start Go server + Queue Worker + Vite+ dev server
pnpm run build               # Frontend production build
pnpm run build:ssr           # Frontend production build with SSR
go build -o app .            # Compile Go production binary (app.exe on Windows)

# Database & routing utilities
go run . migrate             # Run database migrations
go run . migrate:fresh       # Drop all tables and re-run migrations
go run . db:seed             # Seed initial demo data
go run . route:list          # List all registered routes

# Code style, type checking & tests
gofmt -w .                   # Format Go source files
go vet ./...                 # Run Go static analysis
go test -v ./...             # Run the full Go feature test suite
pnpm run types:check         # Run TypeScript check (tsc --noEmit)
pnpm run check               # Run Vite+ lint & format checks
pnpm run check:fix           # Auto-fix frontend lint & format issues
```

## License

This project is open-sourced software licensed under the [MIT License](./LICENSE.md) and is free for both personal and commercial use.
