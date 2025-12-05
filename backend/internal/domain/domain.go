package domain

import (
	"context"
	"time"

	"github.com/google/uuid"
)

type Role string

const (
	RoleAdmin Role = "admin"
	RoleUser  Role = "user"
)

type User struct {
	ID        uuid.UUID `json:"id" db:"id"`
	Email     string    `json:"email" db:"email"`
	Password  string    `json:"-" db:"password_hash"`
	FullName  string    `json:"full_name" db:"full_name"`
	Role      Role      `json:"role" db:"role"`
	IsActive  bool      `json:"is_active" db:"is_active"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	UpdatedAt time.Time `json:"updated_at" db:"updated_at"`
}

type App struct {
	ID           uuid.UUID `json:"id" db:"id"`
	Name         string    `json:"name" db:"name"`
	URL          string    `json:"url" db:"url"`
	IconURL      string    `json:"icon_url" db:"icon_url"`
	IsActive     bool      `json:"is_active" db:"is_active"`
	DisplayOrder int       `json:"display_order" db:"display_order"`
}

type PersonalHistory struct {
	ID         uuid.UUID              `json:"id" db:"id"`
	UserID     uuid.UUID              `json:"user_id" db:"user_id"`
	Data       map[string]interface{} `json:"data" db:"data"` // JSONB
	Category   string                 `json:"category" db:"category"`
	RecordedAt time.Time              `json:"recorded_at" db:"recorded_at"`
}

// Repository Interfaces
type UserRepository interface {
	Create(ctx context.Context, user *User) error
	GetByEmail(ctx context.Context, email string) (*User, error)
	GetByID(ctx context.Context, id uuid.UUID) (*User, error)
	ListUsers(ctx context.Context, page, limit int, search string) ([]User, int, error)
	AssignApp(ctx context.Context, userID, appID uuid.UUID) error
	UnassignApp(ctx context.Context, userID, appID uuid.UUID) error
	GetUserApps(ctx context.Context, userID uuid.UUID) ([]uuid.UUID, error)
}

type AppRepository interface {
	ListAvailable(ctx context.Context, userID uuid.UUID, search string) ([]App, error)
}

type HistoryRepository interface {
	Save(ctx context.Context, history *PersonalHistory) error
	GetByUserID(ctx context.Context, userID uuid.UUID) ([]PersonalHistory, error)
}
