package settingsprofile

import (
	"go.laravel.com/auth"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UpdateProfileInput struct {
	Name  string `json:"name"`
	Email string `json:"email" transform:"lowercase"`
}

func (f *UpdateProfileInput) Rules(r *web.Request) (validation.Rules, error) {
	user := models.CurrentUser(r)
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255), model.Unique[models.User]().Ignore(user)),
	), nil
}

type DeleteProfileInput struct {
	Password string `json:"password"`
}

func (f *DeleteProfileInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Password, rule.Required, auth.CurrentPassword),
	)
}

func Edit(r *web.Request) *web.Response {
	return inertia.Render("app/settings/profile", inertia.Props{
		"mustVerifyEmail": true,
		"status":          r.Session().Get("status"),
	})
}

func Update(r *web.Request) *web.Response {
	form, err := r.Validate[UpdateProfileInput]()
	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	values := db.Values{
		"name":  form.Name,
		"email": form.Email,
	}
	if user.Email != form.Email {
		values["email_verified_at"] = nil
	}

	if err := model.Update(r, user, values); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{
		"type":    "success",
		"message": "个人资料已更新。",
	})

	return web.RedirectRoute("profile.edit")
}

func Destroy(r *web.Request) *web.Response {
	if _, err := r.Validate[DeleteProfileInput](); err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)

	if err := auth.Logout(r); err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, user); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("home")
}
