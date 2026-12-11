package passwords

import (
	"go.laravel.com/auth"
	"go.laravel.com/date"
	"go.laravel.com/hash"
	"go.laravel.com/inertia"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type ForgotInput struct {
	Email string `json:"email" transform:"lowercase"`
}

func (f *ForgotInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Email, rule.Required, rule.Email),
	)
}

type ResetInput struct {
	Token    string `json:"token"`
	Email    string `json:"email" transform:"lowercase"`
	Password string `json:"password"`
}

func (f *ResetInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Token, rule.Required),
		rule.Field(&f.Email, rule.Required, rule.Email),
		rule.Field(&f.Password, rule.Required, rule.Min(8), hash.Password, rule.Confirmed),
	)
}

type ConfirmInput struct {
	Password string `json:"password"`
}

func (f *ConfirmInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Password, rule.Required, auth.CurrentPassword),
	)
}

func ShowForgot(r *web.Request) *web.Response {
	return inertia.Render("app/auth/forgot-password", inertia.Props{
		"status": r.Session().Get("status"),
	})
}

func SendResetLink(r *web.Request) *web.Response {
	form, err := r.Validate[ForgotInput]()
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.SendResetLink[models.User](r, form.Email); err != nil {
		return web.Fail(err)
	}

	return web.Back().With("status", "如果该邮箱已注册，我们已发送密码重置链接。")
}

func ShowReset(r *web.Request) *web.Response {
	return inertia.Render("app/auth/reset-password", inertia.Props{
		"token":         r.PathValue("token"),
		"email":         r.URL.Query().Get("email"),
		"passwordRules": "",
	})
}

func Reset(r *web.Request) *web.Response {
	form, err := r.Validate[ResetInput]()
	if err != nil {
		return web.Fail(err)
	}

	if _, err := auth.ResetPassword[models.User](r, form.Email, form.Token, form.Password); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("login").With("status", "密码已重置，请使用新密码登录。")
}

func ShowConfirm(r *web.Request) *web.Response {
	return inertia.Render("app/auth/confirm-password")
}

func Confirm(r *web.Request) *web.Response {
	if _, err := r.Validate[ConfirmInput](); err != nil {
		return web.Fail(err)
	}

	r.Session().Put("auth.password_confirmed_at", date.Now(r).Unix())

	return auth.RedirectIntendedRoute("dashboard")
}
