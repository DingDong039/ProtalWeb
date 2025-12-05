Protoweb Profile Application Context
เอกสารนี้นี้คืคือ Context File สำสำหรัรับการพัพัฒนาเว็ว็บแอปพลิลิเคชัชัน "Protoweb Profile" โดยเน้น้นสถาปัปัตยกรรมที่ที่สะอาด(Clean Architecture), รองรัรับการขยายตัตัว (Scalable), และใช้ช้ Tech Stack ที่ที่ทัทันสมัมัยที่ที่สุสุดตามที่ที่ระบุบุไว้ว้
1. Project Overview & Business Requirements
1.1 Business Goals
สร้ร้างเว็ว็บแอปพลิลิเคชัชันสำสำหรัรับจัจัดการโปรไฟล์ล์ผู้ผู้ใช้ช้ (Profile Web App) ที่ที่มีมีความสามารถดัดังนี้นี้:
1.
Dashboard
: หน้น้าหลัลักแสดงภาพรวม
2.
App Launcher
: หน้น้า Login และ Landing page ที่ที่แสดงรายชื่ชื่อแอปพลิลิเคชัชันที่ที่ผู้ผู้ใช้ช้มีมีสิสิทธิ์ธิ์เข้ข้าถึถึง(Configurable)
3.
Data Storage
:
แยกข้ข้อมูมูล User ระหว่ว่าง Admin และ User ทั่ทั่วไป
เก็ก็บ Personal History Data เพื่พื่อนำนำไปใช้ช้กักับแอปฯ อื่อื่นๆ ใน Ecosystem ได้ด้
4.
Settings
: หน้น้าตั้ตั้งค่ค่าสำสำหรัรับ Admin (จัจัดการผู้ผู้ใช้ช้/แอป) และ User (แก้ก้ไขโปรไฟล์ล์)
1.2 Design Language
Theme
: Pastel Orange Tones (โทนส้ส้มพาสเทล) ให้ห้ความรู้รู้สึสึกทัทันสมัมัย สบายตา
Style
: Clean Modern UI
2. Tech Stack & Infrastructure
2.1 Backend
Language
: Go 1.25 (ใช้ช้ฟีฟีเจอร์ร์ล่ล่าสุสุดและความเสถีถียรของ Go)
Framework
: Gin Web Framework
Database
: PostgreSQL
Auth
: JWT (JSON Web Token)
Architecture
: Clean Architecture (Domain, Repository, Service, Handler, Middleware)
2.2 Frontend
Framework
: Angular 21 (สมมติติใช้ช้ฟีฟีเจอร์ร์ล่ล่าสุสุด: Signals, Standalone Components, Control Flow Syntax)
UI Library
: Angular Material + MUI concepts (Custom Theme)
Icons
: Material Symbols / Lucide
State Management
: Angular Signals (Native)
2.3 DevOps & Infra
Containerization
: Docker & Docker Compose (แยก environment: dev, staging, prod)
CI/CD
: GitLab CI
Version Control
: Git
3. System Architecture & Database Design
3.1 Entity Relationship Diagram (Mermaid)
erDiagram USERS ||--o{ PERSONAL_HISTORY : "has" USERS ||--o{ USER_ROLES : "assigned" ROLES ||--o{ USER_ROLES : "defines" AVAILABLE_APPS ||--o{ USER_APPS_ACCESS : "granted_to" USERS ||--o{ USER_APPS_ACCESS : "can_access" USERS { uuid id PK string email UK string password_hash string full_name boolean is_active timestamp created_at timestamp updated_at } ROLES { int id PK string name "Admin, User" string description } PERSONAL_HISTORY { uuid id PK uuid user_id FK jsonb data "Flexible history data" string category timestamp recorded_at } AVAILABLE_APPS { uuid id PK string name string url string icon_url boolean is_active int display_order } USER_APPS_ACCESS { uuid user_id FK uuid app_id FK string permission_level
}
3.2 Backend Directory Structure (Go Standard Layout)
/backend├── cmd/│ └── main.go # Entry point├── config/ # Configuration loader (Env variables)├── internal/│ ├── domain/ # Core business entities & interfaces (Pure Go)│ ├── repository/ # Database implementations (Postgres)│ ├── service/ # Business logic use cases│ ├── handler/ # HTTP handlers (Gin)│ │ ├── http/│ │ └── router.go│ └── middleware/ # Auth, CORS, Logger├── pkg/ # Public libraries (Utils, JWT helpers)├── migrations/ # SQL Migration files├── Dockerfile└── go.mod
3.3 Frontend Directory Structure (Angular Best Practices)
/frontend├── src/│ ├── app/│ │ ├── core/ # Singleton services, interceptors, guards│ │ │ ├── auth/│ │ │ └── config/│ │ ├── shared/ # Reusable UI components, pipes, directives│ │ │ ├── ui/ # Dumb components (Buttons, Cards)│ │ │ └── utils/│ │ ├── features/ # Page modules (Lazy loaded)│ │ │ ├── auth/ # Login, Register│ │ │ ├── dashboard/ # Main Dashboard│ │ │ ├── profile/ # Personal History│ │ │ └── admin/ # Settings & App Config│ │ ├── layout/ # Main Layout, Header, Sidebar│ │ ├── app.component.ts│ │ └── app.routes.ts│ ├── assets/│ ├── styles/ # Global styles, variables (Pastel Orange)│ └── environments/├── Dockerfile└── angular.json
4. Development Phases (Workflow)
พื่
แบ่บ่งงานออกเป็ป็นเฟสย่ย่อย เพื่พื่อให้ห้สามารถ Typecheck และ Test ได้ด้ง่ง่ายตามหลัลักการ "Typecheck when donemaking a series of changes"
Phase 1: Infrastructure & Foundation (Week 1)
Goal
: เตรีรียม Environment และ Project Structure
Tasks
:
1.
[Infra] Setup
docker-compose.yml
(Postgres, Go API, Angular Dev Server).
2.
[DB] ออกแบบ Database Schema และสร้ร้าง Migration Scripts (SQL).
3.
[Backend] Init Go Module, Setup Gin Router, Config Loader, Logger.
4.
[Frontend] Init Angular Project, Setup Tailwind/Material Theme (Pastel Orange Palette).
5.
[Repo] Setup GitLab CI Pipeline พื้พื้นฐาน (Build & Test stages).
Phase 2: Backend Core & Authentication (Week 2)
Goal
: ระบบหลัลังบ้บ้านพร้ร้อมรัรับ Request และจัจัดการ User
Tasks
:
1.
[Backend] Implement
UserRepository
&
AuthService
(Login, Register).
2.
[Backend] Implement JWT Middleware & RBAC (Role-Based Access Control).
3.
[Backend] Create
UserHandler
(CRUD Users).
4.
[Test] Write Unit Tests for Auth Logic (Go
testing
package).
Phase 3: Business Logic - Profile & Apps (Week 3)
Goal
: ฟีฟีเจอร์ร์หลัลักตาม Business Requirement
Tasks
:
1.
[Backend] Implement
HistoryRepository
&
HistoryService
(CRUD Personal History).
2.
[Backend] Implement
AppConfigRepository
(Manage available apps).
3.
[Backend] API Endpoint:
GET /api/v1/apps
(List apps available for user).
4.
[Test] Integration Test สำสำหรัรับ API Endpoints หลัลัก.
Phase 4: Frontend Core & Auth UI (Week 4)
Goal
: หน้น้าบ้บ้านเชื่ชื่อมต่ต่อระบบ Login ได้ด้
Tasks
:
1.
[Frontend] Setup
AuthService
(Connect to API, Store Token).
2.
[Frontend] Create
Login Page
: Clean UI, แสดงรายการ Apps (Public/Guest view).
3.
[Frontend] Implement
AuthGuard
และ Routing.
4.
[Frontend] Create
Layout
: Sidebar/Navbar with Pastel Orange Theme.
Phase 5: Frontend Features (Week 5)
Goal
: หน้น้า Dashboard และ Settings
Tasks
:
1.
[Frontend]
Dashboard Page
: แสดง Widget และข้ข้อมูมูลสรุรุป.
2.
[Frontend]
Profile/History Page
: ฟอร์ร์มกรอกข้ข้อมูมูลส่ส่วนตัตัว (Reactive Forms).
3.
[Frontend]
Admin Settings
: ตารางจัจัดการ User และ Apps (ใช้ช้ Material Table).
4.
[Frontend] Apply "Pastel Orange" Design System (Buttons, Cards, Inputs).
Phase 6: Optimization & Deployment (Week 6)
Goal
: เตรีรียมขึ้ขึ้น Production
Tasks
:
1.
[Infra] Finalize
docker-compose.prod.yml
.
2.
[CI/CD] Config GitLab CI/CD for Staging/Prod Deployment.
3.
[Refactor] Code Review, Performance Tuning, Remove unused code.
5. Detailed Specifications & Code Snippets
5.1 Docker Infrastructure
File:
docker-compose.dev.yml
services: postgres: image: postgres:16-alpine environment: POSTGRES_USER: admin POSTGRES_PASSWORD: password POSTGRES_DB: protoweb_db ports: - "5432:5432" volumes: - pgdata:/var/lib/postgresql/data backend: build: context: ./backend dockerfile: Dockerfile ports: - "8080:8080" environment: DB_HOST: postgres DB_USER: admin DB_PASSWORD: password DB_NAME: protoweb_db depends_on: - postgres
frontend: build: context: ./frontend dockerfile: Dockerfile ports: - "4200:4200" volumes: - ./frontend:/app - /app/node_modulesvolumes: pgdata:
5.2 Backend Code Style (Go)
ยึยึ
ด
หลัลัก
Clean Architecture
และ
Dependency Injection
.
Interface Definition (Domain Layer)
:
// internal/domain/user.gotype User struct { ID uuid.UUID `json:"id"` Email string `json:"email"` Role string `json:"role"`}type UserRepository interface { GetByEmail(ctx context.Context, email string) (*User, error) Create(ctx context.Context, user *User) error}
Service Implementation
:
// internal/service/user_service.gotype userService struct { repo domain.UserRepository timeout time.Duration}func NewUserService(r domain.UserRepository) domain.UserService { return &userService{repo: r, timeout: time.Second * 2}}
5.3 Frontend Code Style (Angular 21+)
ใช้ช้
Signals
และ
Standalone Components
.
Theme Configuration (styles.css)
:
:root { --primary-pastel-orange: #FFB7B2; --secondary-pastel-orange: #FFDAC1; --accent-color: #E2F0CB; --text-dark: #4A4A4A;}
Component Pattern
:
@Component({ selector: 'app-dashboard', standalone: true, imports: [CommonModule, MatCardModule], template: ` <div class="dashboard-container"> @if (loading()) { <mat-spinner></mat-spinner> } @else { <div class="app-grid"> @for (app of apps(); track app.id) { <app-launcher-card [app]="app"></app-launcher-card> } </div> } </div> `, changeDetection: ChangeDetectionStrategy.OnPush})export class DashboardComponent { private appService = inject(AppService); // Using Signals for state apps = this.appService.availableApps; // Signal<App[]> loading = this.appService.isLoading; // Signal<boolean>}
5.4 CI/CD Pipeline (GitLab)
File:
.gitlab-ci.yml
stages: - test - build - deployunit_test_backend: stage: test image: golang:1.25 script: - cd backend - go test ./... -vbuild_docker:
stage: build script: - docker build -t [registry.gitlab.com/group/project/backend:latest](https://regist - docker build -t [registry.gitlab.com/group/project/frontend:latest](https://regisdeploy_staging: stage: deploy only: - master script: - docker-compose -f docker-compose.prod.yml up -d
6. API Specification (Brief)
Method
Endpoint
Description
Role
POST
/api/v1/auth/login
เข้ข้าสู่สู่ระบบและรัรับ Token
Public
GET
/api/v1/me
ดึดึ
ง
ข้ข้
อ
มู
ล Profile ของตนเอง
User/Admin
GET
/api/v1/apps
ดึดึ
งร
ายชื่ชื่อแอปที่ที่ใช้ช้งานได้ด้
Public/User
POST
/api/v1/history
บับั
น
ทึทึ
ก
ประวัวัติติส่ส่วนตัตัว
User
GET
/api/v1/admin/users
ดูดู
ร
ายชื่ชื่อผู้ผู้ใช้ช้ทั้ทั้งหมด
Admin
พิ่
ใ