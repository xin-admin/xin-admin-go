package feature_test

import (
	"net/http"
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func loginAsAdmin(t *testing.T, client *laraveltest.Client, email, password string) {
	t.Helper()
	client.Post("/admin/login", url.Values{
		"email":    {email},
		"password": {password},
	}).AssertRedirect("/admin/dashboard")
}

func TestAdminAuthenticationAndGuardIsolation(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	// Guest redirected from admin dashboard
	client.Get("/admin/dashboard").AssertRedirect("/admin/login")

	// Guest JSON request receives 401
	client.GetJSON("/admin/system/info").AssertUnauthorized()

	// Login screen renders
	client.Get("/admin/login").AssertOK().AssertInertia("admin/auth/login")

	// Wrong password fails and records failure log
	client.Post("/admin/login", url.Values{
		"email":    {"admin@example.com"},
		"password": {"wrong-password"},
	}).AssertInvalid("email")

	client.AssertDatabaseHas("admins_login_record", db.Values{
		"username": "admin",
		"status":   "1",
	})

	// Valid login succeeds and records success log
	loginAsAdmin(t, client, "admin@example.com", "password")

	client.AssertDatabaseHas("admins_login_record", db.Values{
		"username": "admin",
		"status":   "0",
	})

	client.Get("/admin/dashboard").AssertOK().AssertInertia("admin/dashboard")

	// Member portal stays independent from admin login
	client.Get("/dashboard").AssertRedirect("/login")

	// Member login works alongside admin session
	member := client.Create(factories.User)
	client.ActingAs(&member).Get("/dashboard").AssertOK().AssertInertia("app/dashboard")

	// Logout admin redirects to admin login
	client.Post("/admin/logout", nil).AssertRedirect("/admin/login")
	client.Get("/admin/dashboard").AssertRedirect("/admin/login")
}

func TestDisabledAdminCannotLogIn(t *testing.T) {
	client := tests.New(t)

	hashed, err := hash.Make(client.Context(), "password")
	if err != nil {
		t.Fatal(err)
	}

	disabled := models.Admin{
		Username: "disabled_admin",
		Nickname: "已停用",
		Email:    "disabled@example.com",
		Password: hashed,
		Status:   0,
	}
	if err := model.Create(client.Context(), &disabled); err != nil {
		t.Fatal(err)
	}

	client.Post("/admin/login", url.Values{
		"email":    {"disabled@example.com"},
		"password": {"password"},
	}).AssertInvalid("email")

	client.AssertDatabaseHas("admins_login_record", db.Values{
		"username": "disabled_admin",
		"status":   "1",
		"msg":      "账号已停用",
	})
}

func TestAdminPermissionEnforcement(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	// Finance admin has UserQuery & DeptQuery, NOT RoleCreate or DictQuery
	loginAsAdmin(t, client, "finance@example.com", "password")

	client.GetJSON("/admin/system/user").AssertOK()
	client.GetJSON("/admin/system/dept").AssertOK()
	client.GetJSON("/admin/system/dict/list").AssertStatus(http.StatusForbidden)
	client.PostJSON("/admin/system/role", map[string]any{
		"name":   "ForbiddenRole",
		"sort":   1,
		"status": 1,
	}).AssertStatus(http.StatusForbidden)
}
