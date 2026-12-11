package verification

import (
	"errors"

	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/urls"
	"go.laravel.com/web"

	"app/models"
)

func Notice(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if user != nil && user.HasVerifiedEmail() {
		return auth.RedirectIntendedRoute("dashboard")
	}

	return inertia.Render("app/auth/verify-email", inertia.Props{
		"status": r.Session().Get("status"),
	})
}

func Resend(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if user != nil && user.HasVerifiedEmail() {
		return auth.RedirectIntendedRoute("dashboard")
	}

	if err := auth.SendVerificationLink(r, user); err != nil {
		return web.Fail(err)
	}

	return web.Back().With("status", "verification-link-sent")
}

func Verify(r *web.Request) *web.Response {
	_, err := auth.VerifyEmail[models.User](r)
	switch {
	case errors.Is(err, urls.ErrExpired),
		errors.Is(err, urls.ErrInvalidSignature),
		errors.Is(err, auth.ErrInvalidVerificationLink):
		return web.RedirectRoute("verification.notice").With("status", "验证链接已过期或无效，请重新发送。")
	case err != nil:
		return web.Fail(err)
	}

	return auth.RedirectIntendedRoute("dashboard")
}
