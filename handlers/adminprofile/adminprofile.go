package adminprofile

import (
	"net/http"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/adminauth"
	"app/models"
	"app/services"
)

type UpdateInfoInput struct {
	Nickname string  `json:"nickname"`
	Sex      int     `json:"sex"`
	Bio      *string `json:"bio"`
	Mobile   string  `json:"mobile"`
	Email    string  `json:"email" transform:"lowercase"`
}

func (f *UpdateInfoInput) Rules(r *web.Request) (validation.Rules, error) {
	admin := adminauth.Current(r)
	return validation.For(f,
		rule.Field(&f.Nickname, rule.Required, rule.Max(20)),
		rule.Field(&f.Sex, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Bio, rule.Max(255)),
		rule.Field(&f.Mobile, rule.Required, rule.Max(20)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(50),
			model.Unique[models.Admin]("email").Ignore(admin.ID),
		),
	), nil
}

type UpdatePasswordInput struct {
	OldPassword string `json:"oldPassword"`
	NewPassword string `json:"newPassword"`
	RePassword  string `json:"rePassword"`
}

func (f *UpdatePasswordInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.OldPassword, rule.Required, rule.Min(6), rule.Max(20)),
		rule.Field(&f.NewPassword, rule.Required, rule.Min(6), rule.Max(20), hash.Password),
		rule.Field(&f.RePassword, rule.Required, rule.Same(&f.NewPassword)),
	)
}

type UploadAvatarInput struct {
	File *web.Upload `json:"file"`
}

func (f *UploadAvatarInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.File, rule.Required, rule.Image, rule.Max(5120)),
	)
}

func Info(r *web.Request) *web.Response {
	admin := adminauth.Current(r)
	if err := admin.PopulateComputed(r); err != nil {
		return web.Fail(err)
	}
	access, err := admin.Access(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": map[string]any{
			"access": access,
			"info":   admin,
		},
	})
}

func UpdateInfo(r *web.Request) *web.Response {
	form, err := r.Validate[UpdateInfoInput]()
	if err != nil {
		return web.Fail(err)
	}

	admin := adminauth.Current(r)
	if err := model.Update(r, admin, db.Values{
		"nickname": form.Nickname,
		"sex":      form.Sex,
		"bio":      form.Bio,
		"mobile":   form.Mobile,
		"email":    form.Email,
	}); err != nil {
		return web.Fail(err)
	}

	if err := admin.PopulateComputed(r); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "个人信息更新成功",
		"data":    admin,
	})
}

func UpdatePassword(r *web.Request) *web.Response {
	form, err := r.Validate[UpdatePasswordInput]()
	if err != nil {
		return web.Fail(err)
	}

	admin := adminauth.Current(r)
	if !hash.Check(form.OldPassword, admin.Password) {
		return web.JSON(map[string]any{
			"message": "旧密码不正确",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	hashed, err := hash.Make(r, form.NewPassword)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, admin, db.Values{"password": hashed}); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "密码修改成功",
	})
}

func UploadAvatar(r *web.Request) *web.Response {
	form, err := r.Validate[UploadAvatarInput]()
	if err != nil {
		return web.Fail(err)
	}

	admin := adminauth.Current(r)
	uploaderID := admin.ID
	uploaded, err := services.From(r).SysFiles.Upload(r, form.File, 2, 20, &uploaderID)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, admin, db.Values{"avatar_id": uploaded.ID}); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "头像上传成功",
		"data":    uploaded,
	})
}

func LoginRecords(r *web.Request) *web.Response {
	admin := adminauth.Current(r)
	records, err := model.Query[models.LoginRecord]().
		WhereEq("user_id", admin.ID).
		OrderByDesc("id").
		Limit(10).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": records,
	})
}
