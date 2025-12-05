package domain

import (
	"context"
	"database/sql/driver"
	"encoding/json"
	"errors"
	"time"

	"github.com/google/uuid"
)

type ProfileData struct {
	Bio    string   `json:"bio"`
	Skills []string `json:"skills"`
}

func (p ProfileData) Value() (driver.Value, error) {
	return json.Marshal(p)
}

func (p *ProfileData) Scan(value interface{}) error {
	b, ok := value.([]byte)
	if !ok {
		return errors.New("type assertion to []byte failed")
	}
	return json.Unmarshal(b, &p)
}

type Profile struct {
	UserID    uuid.UUID   `json:"user_id"`
	Data      ProfileData `json:"data"`
	UpdatedAt time.Time   `json:"updated_at"`
}

type ProfileRepository interface {
	GetByUserID(ctx context.Context, userID uuid.UUID) (*Profile, error)
	Upsert(ctx context.Context, profile *Profile) error
}
