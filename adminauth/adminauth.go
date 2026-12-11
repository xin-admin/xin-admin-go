package adminauth

import (
	"context"
	"net/http"

	"go.laravel.com/web"

	"app/models"
	"app/support/adminperm"
)

const sessionKey = "admin_auth_id"

type contextKey struct{}

type Load struct{}

func (Load) Handle(r *web.Request, next web.Next) *web.Response {
	if !r.HasSession() {
		return next(r)
	}

	adminID, ok := r.Session().Value[int64](sessionKey)
	if !ok || adminID <= 0 {
		return next(r)
	}

	admin, err := models.ActiveAdmins().Find(r, adminID)
	if err != nil {
		r.Session().Forget(sessionKey)
		return next(r)
	}

	ctx := context.WithValue(r.Context(), contextKey{}, &admin)
	return next(r.WithContext(ctx))
}

func Current(ctx context.Context) *models.Admin {
	admin, _ := ctx.Value(contextKey{}).(*models.Admin)
	return admin
}

func Login(r *web.Request, admin *models.Admin) {
	r.Session().Put(sessionKey, admin.ID)
	r.Session().Regenerate()
}

func Logout(r *web.Request) {
	r.Session().Forget(sessionKey)
	r.Session().Regenerate()
}

type Authenticate struct{}

func (Authenticate) Handle(r *web.Request, next web.Next) *web.Response {
	if Current(r) == nil {
		if r.ExpectsJSON() {
			return web.JSON(map[string]any{"message": "Unauthenticated."}).WithStatus(http.StatusUnauthorized)
		}
		return web.RedirectRoute("admin.login")
	}

	return next(r)
}

type Guest struct{}

func (Guest) Handle(r *web.Request, next web.Next) *web.Response {
	if Current(r) != nil {
		return web.RedirectRoute("admin.dashboard")
	}

	return next(r)
}

type RequirePermission struct {
	Permission adminperm.Permission
}

func Permission(perm adminperm.Permission) RequirePermission {
	return RequirePermission{Permission: perm}
}

func (m RequirePermission) Handle(r *web.Request, next web.Next) *web.Response {
	admin := Current(r)
	if admin == nil {
		return web.JSON(map[string]any{"message": "Unauthenticated."}).WithStatus(http.StatusUnauthorized)
	}

	if admin.Status != 1 {
		return web.JSON(map[string]any{"message": "账号已被停用。"}).WithStatus(http.StatusForbidden)
	}

	allowed, err := admin.HasPermission(r, string(m.Permission))
	if err != nil {
		return web.Fail(err)
	}
	if !allowed {
		return web.JSON(map[string]any{"message": "没有操作权限。"}).WithStatus(http.StatusForbidden)
	}

	return next(r)
}
