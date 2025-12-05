package repository

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"github.com/google/uuid"
	_ "github.com/lib/pq"
	"github.com/protal-web/backend/internal/domain"
)

type PostgresRepo struct {
	db *sql.DB
}

func NewPostgresRepo(db *sql.DB) *PostgresRepo {
	return &PostgresRepo{db: db}
}

func (r *PostgresRepo) Create(ctx context.Context, user *domain.User) error {
	query := `
		INSERT INTO users (email, password_hash, full_name, role, is_active)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, created_at, updated_at
	`
	return r.db.QueryRowContext(ctx, query,
		user.Email, user.Password, user.FullName, user.Role, user.IsActive,
	).Scan(&user.ID, &user.CreatedAt, &user.UpdatedAt)
}

func (r *PostgresRepo) GetByEmail(ctx context.Context, email string) (*domain.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, role, is_active, created_at, updated_at
		FROM users
		WHERE email = $1
	`
	var user domain.User
	err := r.db.QueryRowContext(ctx, query, email).Scan(
		&user.ID, &user.Email, &user.Password, &user.FullName, &user.Role, &user.IsActive, &user.CreatedAt, &user.UpdatedAt,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, errors.New("user not found")
		}
		return nil, err
	}
	return &user, nil
}

func (r *PostgresRepo) GetByID(ctx context.Context, id uuid.UUID) (*domain.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, role, is_active, created_at, updated_at
		FROM users
		WHERE id = $1
	`
	var user domain.User
	err := r.db.QueryRowContext(ctx, query, id).Scan(
		&user.ID, &user.Email, &user.Password, &user.FullName, &user.Role, &user.IsActive, &user.CreatedAt, &user.UpdatedAt,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, errors.New("user not found")
		}
		return nil, err
	}
	return &user, nil
}

func (r *PostgresRepo) ListAvailable(ctx context.Context, userID uuid.UUID, search string) ([]domain.App, error) {
	query := `
		SELECT id, name, url, icon_url, is_active, display_order
		FROM apps
		WHERE is_active = true
	`
	args := []interface{}{}
	if search != "" {
		query += " AND name ILIKE $1"
		args = append(args, "%"+search+"%")
	}
	query += " ORDER BY display_order ASC"

	rows, err := r.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var apps []domain.App
	for rows.Next() {
		var app domain.App
		if err := rows.Scan(&app.ID, &app.Name, &app.URL, &app.IconURL, &app.IsActive, &app.DisplayOrder); err != nil {
			return nil, err
		}
		apps = append(apps, app)
	}
	return apps, nil
}

func (r *PostgresRepo) ListUsers(ctx context.Context, page, limit int, search string) ([]domain.User, int, error) {
	offset := (page - 1) * limit

	// Base query
	query := `
		SELECT id, email, full_name, role, is_active, created_at, updated_at
		FROM users
		WHERE 1=1
	`
	countQuery := `SELECT COUNT(*) FROM users WHERE 1=1`

	args := []interface{}{}
	argCount := 1

	if search != "" {
		filter := "%" + search + "%"
		query += fmt.Sprintf(" AND (email ILIKE $%d OR full_name ILIKE $%d)", argCount, argCount)
		countQuery += fmt.Sprintf(" AND (email ILIKE $%d OR full_name ILIKE $%d)", argCount, argCount)
		args = append(args, filter)
		argCount++
	}

	// Count total
	var total int
	if err := r.db.QueryRowContext(ctx, countQuery, args...).Scan(&total); err != nil {
		return nil, 0, err
	}

	// Add pagination
	query += fmt.Sprintf(" ORDER BY created_at DESC LIMIT $%d OFFSET $%d", argCount, argCount+1)
	args = append(args, limit, offset)

	rows, err := r.db.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var users []domain.User
	for rows.Next() {
		var user domain.User
		if err := rows.Scan(&user.ID, &user.Email, &user.FullName, &user.Role, &user.IsActive, &user.CreatedAt, &user.UpdatedAt); err != nil {
			return nil, 0, err
		}
		users = append(users, user)
	}

	return users, total, nil
}

func (r *PostgresRepo) AssignApp(ctx context.Context, userID, appID uuid.UUID) error {
	query := `INSERT INTO user_apps (user_id, app_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`
	_, err := r.db.ExecContext(ctx, query, userID, appID)
	return err
}

func (r *PostgresRepo) UnassignApp(ctx context.Context, userID, appID uuid.UUID) error {
	query := `DELETE FROM user_apps WHERE user_id = $1 AND app_id = $2`
	_, err := r.db.ExecContext(ctx, query, userID, appID)
	return err
}

func (r *PostgresRepo) GetUserApps(ctx context.Context, userID uuid.UUID) ([]uuid.UUID, error) {
	query := `SELECT app_id FROM user_apps WHERE user_id = $1`
	rows, err := r.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var appIDs []uuid.UUID
	for rows.Next() {
		var appID uuid.UUID
		if err := rows.Scan(&appID); err != nil {
			return nil, err
		}
		appIDs = append(appIDs, appID)
	}
	return appIDs, nil
}
