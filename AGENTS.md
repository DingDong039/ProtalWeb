# AGENTS.md - Quick Reference for Agentic Coding Assistants

## Commands

**Frontend (Angular 21)**: `cd frontend`
- Dev: `npm start` (runs on :4200 with API proxy to :8080)
- Build: `npm run build` (prod: `ng build --configuration production`)
- Test: `npm test` (single file: `ng test --include='**/file.spec.ts'`)
- Lint: `npm run lint` (fix: `npm run lint:fix`)
- Format: `npm run format` (Prettier, 100 char width, single quotes)

**Backend (Go 1.25)**: `cd backend`
- Run: `go run cmd/main.go` (port :8080)
- Build: `go build -o backend.exe cmd/main.go`
- Test all: `go test ./...`
- Test package: `go test ./internal/service/...`
- Test single: `go test -run TestFunctionName ./internal/service`

## Code Style

**Frontend**: Standalone components, OnPush change detection, Signal-based state/forms, new control flow (`@if`, `@for`), signal queries (`viewChild`), lazy routes, `app-` selector prefix, 2-space indent, single quotes, Tailwind + Material 3.

**Backend**: Clean architecture (Handler→Service→Repository), context.Context for DB ops, domain models not DTOs, structured logging, error wrapping, meaningful names, SOLID principles.

**Security**: JWT in HttpOnly cookies, `withCredentials: true`, never localStorage, validate inputs, server-side pagination, GIN indexes on JSONB.
