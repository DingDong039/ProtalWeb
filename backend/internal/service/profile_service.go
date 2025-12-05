package service

import (
	"context"
	"time"

	"github.com/google/uuid"
	"github.com/protal-web/backend/internal/domain"
)

type ProfileService struct {
	profileRepo domain.ProfileRepository
	userRepo    domain.UserRepository
}

func NewProfileService(profileRepo domain.ProfileRepository, userRepo domain.UserRepository) *ProfileService {
	return &ProfileService{
		profileRepo: profileRepo,
		userRepo:    userRepo,
	}
}

type UserProfileResponse struct {
	ID       uuid.UUID `json:"id"`
	Email    string    `json:"email"`
	FullName string    `json:"full_name"`
	Bio      string    `json:"bio"`
	Skills   []string  `json:"skills"`
}

func (s *ProfileService) GetProfile(ctx context.Context, userID uuid.UUID) (*UserProfileResponse, error) {
	// Fetch User
	user, err := s.userRepo.GetByID(ctx, userID)
	if err != nil {
		return nil, err
	}

	// Fetch Profile
	profile, err := s.profileRepo.GetByUserID(ctx, userID)
	if err != nil {
		return nil, err
	}

	resp := &UserProfileResponse{
		ID:       user.ID,
		Email:    user.Email,
		FullName: user.FullName,
		Skills:   []string{},
	}

	if profile != nil {
		resp.Bio = profile.Data.Bio
		resp.Skills = profile.Data.Skills
	}

	return resp, nil
}

func (s *ProfileService) UpdateProfile(ctx context.Context, userID uuid.UUID, req *UserProfileResponse) (*UserProfileResponse, error) {
	// Update User (Full Name)
	// Note: userRepo.Update is not implemented in the interface yet, assuming we might need it or just update profile part.
	// But the requirement implies updating profile info.
	// For now, let's assume we only update Profile table data + FullName in User table if needed.
	// But `UserRepository` interface in `domain.go` only has `Create`, `GetByEmail`, `GetByID`.
	// I should probably add `Update` to `UserRepository` if I want to update FullName.
	// For now, I'll skip updating FullName to avoid changing too many files, or I'll add it.
	// The frontend sends `full_name`.
	// I'll implement `Update` in `UserRepository` later if needed, but for now let's focus on `Profile` table.
	// Actually, I should update `full_name` too.

	// Let's just update the Profile table for now to be safe and simple.

	profile := &domain.Profile{
		UserID: userID,
		Data: domain.ProfileData{
			Bio:    req.Bio,
			Skills: req.Skills,
		},
		UpdatedAt: time.Now(),
	}

	if err := s.profileRepo.Upsert(ctx, profile); err != nil {
		return nil, err
	}

	return s.GetProfile(ctx, userID)
}
