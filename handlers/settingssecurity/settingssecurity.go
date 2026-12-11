package settingssecurity

import (
	"go.laravel.com/auth"
	"go.laravel.com/hash"
	"go.laravel.com/inertia"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

type UpdatePasswordInput struct {
	CurrentPassword string `json:"current_password"`
	Password        string `json:"password"`
}

func (f *UpdatePasswordInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.CurrentPassword, rule.Required, auth.CurrentPassword),
		rule.Field(&f.Password, rule.Required, rule.Min(8), hash.Password, rule.Confirmed),
	)
}

func Edit(r *web.Request) *web.Response {
	return inertia.Render("app/settings/security", inertia.Props{
		"canManageTwoFactor":   false,
		"canManagePasskeys":    false,
		"passkeys":             []any{},
		"passwordRules":        "",
		"twoFactorEnabled":     false,
		"requiresConfirmation": false,
	})
}

func Update(r *web.Request) *web.Response {
	form, err := r.Validate[UpdatePasswordInput]()
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.UpdatePassword(r, form.Password); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{
		"type":    "success",
		"message": "密码已更新。",
	})

	return web.Back()
}
