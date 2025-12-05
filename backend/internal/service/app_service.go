package service

import (
	"context"

	"github.com/google/uuid"
	"github.com/protal-web/backend/internal/domain"
)

type AppService struct {
	repo domain.AppRepository
}

func NewAppService(repo domain.AppRepository) *AppService {
	return &AppService{repo: repo}
}

func (s *AppService) ListApps(ctx context.Context, userID uuid.UUID, search string) ([]domain.App, error) {
	return s.repo.ListAvailable(ctx, userID, search)
}
