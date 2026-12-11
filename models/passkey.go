package models

import (
	"time"

	"go.laravel.com/db"
)

type Passkey struct {
	ID           int64                   `json:"id"`
	UserID       int64                   `json:"user_id"`
	Name         string                  `json:"name"`
	CredentialID string                  `json:"credential_id"`
	Credential   db.JSON[map[string]any] `json:"credential"`
	LastUsedAt   *time.Time              `json:"last_used_at"`
	CreatedAt    time.Time               `json:"created_at"`
	UpdatedAt    time.Time               `json:"updated_at"`
}
