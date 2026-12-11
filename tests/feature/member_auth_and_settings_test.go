package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestMemberRegistrationLoginAndSettings(t *testing.T) {
	client := tests.New(t)

	// Registration creates user and redirects to dashboard
	client.Post("/register", url.Values{
		"name":                  {"New User"},
		"email":                 {"newuser@example.com"},
		"password":              {"password123"},
		"password_confirmation": {"password123"},
	}).AssertRedirect("/dashboard")

	client.AssertDatabaseHas("users", db.Values{
		"name":  "New User",
		"email": "newuser@example.com",
	})

	// Unverified user redirected to verification notice on /dashboard
	client.Get("/dashboard").AssertRedirect("/email/verify")
	client.Get("/email/verify").AssertOK().AssertInertia("app/auth/verify-email")

	// Logout
	client.Post("/logout", nil).AssertRedirect("/")

	// Verified user login and settings
	hashed, err := hash.Make(client.Context(), "secret123")
	if err != nil {
		t.Fatal(err)
	}

	verified := client.Create(factories.User, func(u *models.User) {
		u.Email = "member@example.com"
		u.Password = hashed
	})

	client.Post("/login", url.Values{
		"email":    {"member@example.com"},
		"password": {"secret123"},
	}).AssertRedirect("/dashboard")

	client.Get("/dashboard").AssertOK().AssertInertia("app/dashboard")
	client.Get("/settings/profile").AssertOK().AssertInertia("app/settings/profile")
	client.Get("/settings/security").AssertOK().AssertInertia("app/settings/security")
	client.Get("/settings/appearance").AssertOK().AssertInertia("app/settings/appearance")

	// Update profile
	client.Patch("/settings/profile", url.Values{
		"name":  {"Updated Member"},
		"email": {"member@example.com"},
	}).AssertRedirect("/settings/profile")

	updated, err := model.Find[models.User](client.Context(), verified.ID)
	if err != nil {
		t.Fatal(err)
	}
	if updated.Name != "Updated Member" {
		t.Fatalf("expected updated name, got %q", updated.Name)
	}

	// Update password
	client.Put("/settings/password", url.Values{
		"current_password":      {"secret123"},
		"password":              {"newsecret456"},
		"password_confirmation": {"newsecret456"},
	}).AssertRedirect("/settings/profile")

	reloaded, err := model.Find[models.User](client.Context(), verified.ID)
	if err != nil {
		t.Fatal(err)
	}
	if !hash.Check("newsecret456", reloaded.Password) {
		t.Fatal("expected password to be updated")
	}

	// Delete account
	client.DeleteJSON("/settings/profile", map[string]any{
		"password": "newsecret456",
	}).AssertRedirect("/")

	client.AssertDatabaseMissing("users", db.Values{"id": verified.ID})
}
