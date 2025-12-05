package service

import (
	"context"

	"github.com/google/uuid"
	"github.com/protal-web/backend/internal/domain"
)

type AdminService struct {
	userRepo domain.UserRepository
}

func NewAdminService(userRepo domain.UserRepository) *AdminService {
	return &AdminService{userRepo: userRepo}
}

type UserListResponse struct {
	Users []domain.User `json:"users"`
	Total int           `json:"total"`
	Page  int           `json:"page"`
	Limit int           `json:"limit"`
}

func (s *AdminService) ListUsers(ctx context.Context, page, limit int, search string) (*UserListResponse, error) {
	if page < 1 {
		page = 1
	}
	if limit < 1 {
		limit = 10
	}

	users, total, err := s.userRepo.ListUsers(ctx, page, limit, search)
	if err != nil {
		return nil, err
	}

	// Ensure users is not nil for JSON
	if users == nil {
		users = []domain.User{}
	}

	return &UserListResponse{
		Users: users,
		Total: total,
		Page:  page,
		Limit: limit,
	}, nil
}

func (s *AdminService) AssignApp(ctx context.Context, userID, appID uuid.UUID) error {
	return s.userRepo.AssignApp(ctx, userID, appID)
}

func (s *AdminService) UnassignApp(ctx context.Context, userID, appID uuid.UUID) error {
	return s.userRepo.UnassignApp(ctx, userID, appID)
}

func (s *AdminService) GetUserApps(ctx context.Context, userID uuid.UUID) ([]uuid.UUID, error) {
	return s.userRepo.GetUserApps(ctx, userID)
}
