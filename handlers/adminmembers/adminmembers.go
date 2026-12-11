package adminmembers

import (
	"net/http"
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/tablequery"
)

type StoreInput struct {
	Name          string `json:"name"`
	Email         string `json:"email" transform:"lowercase"`
	Password      string `json:"password"`
	RePassword    string `json:"rePassword"`
	EmailVerified bool   `json:"email_verified"`
}

func (f *StoreInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255), model.Unique[models.User]("email")),
		rule.Field(&f.Password, rule.Required, rule.Min(8), rule.Max(64), hash.Password),
		rule.Field(&f.RePassword, rule.Required, rule.Same(&f.Password)),
	)
}

type UpdateInput struct {
	Name          string                     `json:"name"`
	Email         string                     `json:"email" transform:"lowercase"`
	EmailVerified validation.Sometimes[bool] `json:"email_verified"`
}

func (f *UpdateInput) Rules(r *web.Request) (validation.Rules, error) {
	userID, err := r.PathInt("user")
	if err != nil {
		return validation.Rules{}, err
	}

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255), model.Unique[models.User]("email").Ignore(userID)),
	), nil
}

type ResetPasswordInput struct {
	ID         int64  `json:"id"`
	Password   string `json:"password"`
	RePassword string `json:"rePassword"`
}

func (f *ResetPasswordInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ID, rule.Required, model.Exists[models.User]("id")),
		rule.Field(&f.Password, rule.Required, rule.Min(8), rule.Max(64), hash.Password),
		rule.Field(&f.RePassword, rule.Required, rule.Same(&f.Password)),
	)
}

func Index(r *web.Request) *web.Response {
	q := model.Query[models.User]().WithCount("passkeys")
	params := r.URL.Query()

	switch strings.TrimSpace(params.Get("email_verified")) {
	case "1", "true":
		q = q.WhereNotNull("email_verified_at")
	case "0", "false":
		q = q.WhereNull("email_verified_at")
	}

	switch strings.TrimSpace(params.Get("two_factor")) {
	case "1", "true":
		q = q.WhereNotNull("two_factor_confirmed_at")
	case "0", "false":
		q = q.WhereNull("two_factor_confirmed_at")
	}

	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields: map[string]string{
			"name":  "like",
			"email": "like",
		},
		QuickSearchFields: []string{"name", "email"},
		SortableColumns:   []string{"id", "name", "email", "email_verified_at", "created_at", "updated_at"},
	})
	if !hasSorter {
		q = q.OrderByDesc("id")
	}

	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(page)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[StoreInput]()
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	user := models.User{
		Name:     form.Name,
		Email:    form.Email,
		Password: hashed,
	}
	if form.EmailVerified {
		now := date.Now(r)
		user.EmailVerifiedAt = &now
	}

	if err := model.Create(r, &user); err != nil {
		return web.Fail(err)
	}

	if err := model.LoadCount(r, &user, "passkeys"); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    user,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateInput]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{
		"name":  form.Name,
		"email": form.Email,
	}
	if verified, ok := form.EmailVerified.Get(); ok {
		if verified && user.EmailVerifiedAt == nil {
			values["email_verified_at"] = date.Now(r)
		} else if !verified && user.EmailVerifiedAt != nil {
			values["email_verified_at"] = nil
		}
	}

	if err := model.Update(r, &user, values); err != nil {
		return web.Fail(err)
	}

	if err := model.LoadCount(r, &user, "passkeys"); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    user,
	})
}

func Destroy(r *web.Request) *web.Response {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	_, _ = db.Table("sessions").WhereEq("user_id", user.ID).Delete(r)

	if err := model.Delete(r, &user); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func ResetPassword(r *web.Request) *web.Response {
	form, err := r.Validate[ResetPasswordInput]()
	if err != nil {
		return web.Fail(err)
	}

	user, err := model.Query[models.User]().Find(r, form.ID)
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &user, db.Values{"password": hashed}); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "密码重置成功",
	})
}

func DisableTwoFactor(r *web.Request) *web.Response {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &user, db.Values{
		"two_factor_secret":         nil,
		"two_factor_recovery_codes": nil,
		"two_factor_confirmed_at":   nil,
	}); err != nil {
		return web.Fail(err)
	}

	if err := model.LoadCount(r, &user, "passkeys"); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "已关闭该用户的两步验证",
		"data":    user,
	})
}
