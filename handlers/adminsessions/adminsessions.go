package adminsessions

import (
	"errors"
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/rate"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/adminauth"
	"app/models"
	"app/services"
)

type LoginInput struct {
	Email    string `json:"email" transform:"lowercase"`
	Password string `json:"password"`
	Remember bool   `json:"remember"`
}

func (f *LoginInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Email, rule.Required, rule.Email),
		rule.Field(&f.Password, rule.Required),
	)
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("admin/auth/login")
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[LoginInput]()
	if err != nil {
		return web.Fail(err)
	}

	limit := rate.PerMinute(5)
	key := "admin-login:" + strings.ToLower(form.Email) + "|" + r.IP()

	if _, err := rate.Check(r, key, limit); err != nil {
		if tooMany, ok := errors.AsType[*rate.TooManyAttemptsError](err); ok {
			return web.Fail(tooMany.On("email", "登录尝试过于频繁，请稍后再试。"))
		}
		return web.Fail(err)
	}

	svc := services.From(r).LoginRecords

	admin, err := models.ActiveAdmins().WhereEq("email", form.Email).First(r)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); ok {
			_ = rate.Hit(r, key, limit)
			_, _ = svc.Record(r, nil, form.Email, false, "账号或密码错误")
			return web.Invalid("email", "用户名或密码错误。")
		}
		return web.Fail(err)
	}

	if admin.Status != 1 {
		_ = rate.Hit(r, key, limit)
		_, _ = svc.Record(r, &admin, form.Email, false, "账号已停用")
		return web.Invalid("email", "该管理员账号已被停用。")
	}

	if !hash.Check(form.Password, admin.Password) {
		_ = rate.Hit(r, key, limit)
		_, _ = svc.Record(r, &admin, form.Email, false, "账号或密码错误")
		return web.Invalid("email", "用户名或密码错误。")
	}

	_ = rate.Clear(r, key)

	values := db.Values{
		"login_ip":   r.IP(),
		"login_time": date.Now(r),
	}
	if hash.NeedsRehash(r, admin.Password) {
		if hashed, err := hash.Make(r, form.Password); err == nil {
			values["password"] = hashed
		}
	}
	if err := model.Update(r, &admin, values); err != nil {
		return web.Fail(err)
	}

	_, _ = svc.Record(r, &admin, form.Email, true, "登录成功")
	adminauth.Login(r, &admin)

	return web.RedirectRoute("admin.dashboard")
}

func Destroy(r *web.Request) *web.Response {
	adminauth.Logout(r)
	return web.RedirectRoute("admin.login")
}
