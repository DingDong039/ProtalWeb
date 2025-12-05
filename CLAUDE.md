# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Run Always
Always use context7 when I need code generation, setup or configuration steps, or
library/API documentation. This means you should automatically use the Context7 MCP
tools to resolve library id and get library docs without me having to explicitly ask.

## Project Overview

Portal-Web is a full-stack enterprise portal application with Angular 21 frontend and Go (Gin) backend, using PostgreSQL with JSONB for flexible data storage. The application provides user authentication, an app launcher dashboard, user profiles, and admin management features.

## Architecture

### Monorepo Structure
```
protal-web/
├── frontend/          # Angular 21 application
├── backend/           # Go backend with Gin framework
├── docker-compose.yml
└── .env
```

### Backend Architecture (Go + Gin)
**Entry Point**: [backend/cmd/main.go](backend/cmd/main.go)

**Clean Architecture Pattern**:
- `internal/domain/` - Domain models and repository interfaces
- `internal/handler/` - HTTP handlers (controllers)
- `internal/service/` - Business logic layer
- `internal/repository/` - Data access implementations
- `internal/middleware/` - Authentication, CORS, logging
- `internal/config/` - Configuration management (Viper)
- `pkg/logger/` - Structured logging

**Dependency Flow**: Handler → Service → Repository → Database

The router setup in [router.go](backend/internal/handler/router.go) defines all API routes under `/api/v1/`:
- `/auth/*` - Login, register, logout, me
- `/apps/*` - List user apps (authenticated)
- `/profile/*` - Get/update profile (authenticated)
- `/admin/*` - User management (authenticated, TODO: add admin role check)

### Frontend Architecture (Angular 21)
**Entry Point**: [frontend/src/main.ts](frontend/src/main.ts)

**Structure**:
- `src/app/core/` - Singleton services (auth), guards
- `src/app/features/` - Feature modules (auth, dashboard, profile, admin)
- `src/app/app.routes.ts` - Route configuration with lazy loading

**Key Patterns**:
- Standalone components (no NgModules)
- Signal-based state management in AuthService
- Route guards: `authGuard` and `adminGuard`
- Lazy-loaded feature components using `loadComponent()`
- HttpClient with `withCredentials: true` for cookie-based auth

### Authentication & Security
**JWT with HttpOnly Cookies** (security best practice from [Business Features.md](Business Features.md)):
- Backend sets HttpOnly, Secure, SameSite=Strict cookies
- Frontend never stores tokens in localStorage/sessionStorage
- All authenticated requests use `withCredentials: true`
- AuthService uses Angular signals for reactive state
- Guards protect routes at both frontend (navigation) and backend (API)

**TODO**: Backend needs admin role middleware implementation (see comment in [router.go:49](backend/internal/handler/router.go#L49))

### Database Schema
PostgreSQL with extensions and JSONB support ([migrations/001_init_schema.sql](backend/migrations/001_init_schema.sql)):
- `users` - User accounts with roles (admin/user)
- `apps` - Available applications
- `user_apps` - Many-to-many user-app access
- `profiles` - User profiles with JSONB data column (flexible schema)
- GIN index on JSONB column for fast queries

### API Proxying
Frontend proxies `/api/*` requests to backend at `localhost:8080` via [proxy.conf.json](frontend/proxy.conf.json).

## Development Commands

### Full Stack (Docker Compose)
```bash
docker-compose -f docker-compose.yml up --build
```
Services:
- PostgreSQL: port 5432
- Backend: port 8080
- Frontend: port 4200

### Backend (Go)
```bash
cd backend

# Build and run
go build -o backend.exe cmd/main.go
./backend.exe

# Run directly
go run cmd/main.go

# Run tests
go test ./...

# Run specific package tests
go test ./internal/service/...
```

Environment variables from `.env` must be set (DATABASE_URL, JWT_SECRET, etc.).

### Frontend (Angular)
```bash
cd frontend

# Development server (with proxy)
npm start
# or
ng serve

# Build
npm run build
# or
ng build

# Production build
ng build --configuration production

# Run tests (Vitest)
npm test
# or
ng test

# Generate component
ng generate component features/feature-name/component-name

# Generate service
ng generate service core/services/service-name
```

The dev server runs on `http://localhost:4200` with API proxy enabled.

### Database Migrations
Manual SQL migrations in [backend/migrations/](backend/migrations/):
1. Create new file: `00X_description.sql`
2. Run migrations manually against PostgreSQL
3. Migrations use UUID extension and JSONB types

## Key Implementation Notes

### Backend
- Use `context.Context` for all database operations
- Repository methods return domain models, not DTOs
- JWT secret must be changed in production (see `.env`)
- CORS currently allows all origins (`*`) - restrict in production
- Logger writes to `backend/logs/` directory
- Admin endpoints need role-based access control middleware

### Frontend - Angular 21 Coding Guidelines

#### Component Patterns

- **All components are standalone** (no NgModules)
- **ALWAYS use `ChangeDetectionStrategy.OnPush`** for all components to optimize performance
- Use **Signal-based forms** (`@angular/forms/signals`) instead of FormBuilder for new forms
  - Simpler, less boilerplate, better type safety
  - Example: `const form = form({ email: [''], password: [''] })`
- **Use signal queries** (`viewChild`, `viewChildren`, `contentChild`, `contentChildren`) instead of decorators
  - More reactive, works in zoneless mode

#### State Management

- Use **Angular Signals** (`signal()`, `computed()`, `effect()`) for reactive state
- For complex state, consider `@ngrx/signals` (state management with signals)
- Services should expose signals to components, not observables when possible
- Example in AuthService: `currentUser = signal<User | null>(null)`

#### Forms & Validation

- **New forms**: Use Signal-based forms API

```typescript
import { form, Control } from '@angular/forms/signals';

export class LoginComponent {
  loginForm = form({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });
}
```

- **Existing forms**: Keep ReactiveFormsModule but plan migration
- Always cast form.value if TypeScript complains: `as { field: type }`

#### Template Best Practices

- Use **new control flow syntax** (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`
- Keep template logic simple - extract complex conditions to component
- Use `trackBy` in `@for` loops with signal arrays
- Event binding: `(click)="method()"` not `(click)="method()"`

#### Material Design & Styling

- Angular Material 21 with Material Design 3 (`mat.theme()`)
- Tailwind CSS 4.0 with PostCSS
- Support both light and dark modes (see [styles.css:38-48](frontend/src/styles.css#L38-L48))
- Material Icons from CDN (see [index.html:10](frontend/src/index.html#L10))

#### Performance Optimization

- Always use `ChangeDetectionStrategy.OnPush`
- Use Zoneless change detection when ready: `provideExperimentalZonelessChangeDetection()`
- Lazy load feature routes at module level
- Use `trackBy` in `@for` loops: `@for (item of items; track item.id)`

#### ESLint Rules

- All TypeScript files checked by @angular-eslint
- Template files checked for accessibility and best practices
- See [frontend/eslint.config.js](frontend/eslint.config.js) for rules
- Run `npm run lint` to check, `npm run lint:fix` to auto-fix

#### Routing & Guards

- Use **lazy loading** for feature components: `loadComponent: () => import(...).then(...)`
- Guards: `authGuard` (redirects to login), `adminGuard` (checks admin role)
- Routes configured in [frontend/src/app/app.routes.ts](frontend/src/app/app.routes.ts)

#### Testing Considerations

- Tests are disabled in schematics by default
- When writing tests, import and use Angular testing utilities
- Consider unit testing signals with `TestBed`

#### Code Style

- Prettier configured for 100 char line width
- Use single quotes in TypeScript
- Angular Material 3 components use `mat-` prefix
- Component selectors use `app-` prefix (e.g., `app-login`)

### Security Considerations (from Business Features)
- **Never** store tokens in localStorage/sessionStorage
- Use HttpOnly cookies with Secure and SameSite flags
- Implement token expiry and refresh token rotation (recommended)
- Validate all inputs at backend with DTOs/schema validation
- Use server-side pagination for user lists (never fetch all users)
- Index JSONB columns with GIN for query performance

## Configuration

### Environment Variables (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing key (change in production!)
- `PORT` - Backend port (default: 8080)
- `ALLOWED_ORIGINS` - CORS origins (default: `*`)
- `POSTGRES_*` - Database credentials
- `FRONTEND_PORT` - Frontend dev server port (default: 4200)

### Ports
- Frontend: 4200
- Backend: 8080
- PostgreSQL: 5432

## Business Requirements Context

The application implements an enterprise portal with:
1. **Authentication Flow** - JWT with HttpOnly cookies
2. **Dashboard (App Launcher)** - Shows apps user has access to
3. **Profile & Personal History** - JSONB-based flexible data storage
4. **Admin Settings** - User management with app assignment

Performance considerations:
- Lazy loading for dashboard app modules
- Server-side pagination for admin user lists
- GIN indexes on JSONB columns
- Route resolvers for pre-loading data

See [Business Features.md](Business Features.md) for detailed requirements.

## General Principles
- **Clean Code**: Prioritize readability, maintainability, and testability.
- **SOLID**: Strictly adhere to Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.
- **Separation of Concerns**: Clearly separate Logic (Service), Data (Repository), and UI (Controller/View).
- **Naming**: Use meaningful variable/function names. Avoid abbreviations unless standard.
- **Formatting**: Limit function size (Small Functions). Avoid deep nesting.

## Behavior Rules
- **No Side Effects**: Functions should do one thing and avoid unexpected state changes.
- **Design Patterns**: Suggest patterns (Factory, Strategy, Builder, etc.) only when they simplify complexity.
- **Refactoring**: Always check for refactoring opportunities before writing new code.
- **Language**: Think in English logic but explain/comment in Thai if requested.
