package admindepts

import (
	"context"
	"net/http"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/tablequery"
)

type StoreInput struct {
	ParentID int64   `json:"parent_id"`
	Name     string  `json:"name"`
	Code     string  `json:"code"`
	Type     int     `json:"type"`
	Sort     int     `json:"sort"`
	Phone    *string `json:"phone"`
	Email    *string `json:"email"`
	Address  *string `json:"address"`
	Remark   *string `json:"remark"`
	Status   int     `json:"status"`
}

func (f *StoreInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ParentID, rule.Required, rule.Func(func(ctx context.Context, field validation.Field) error {
			if f.ParentID == 0 {
				return nil
			}
			exists, err := models.ActiveDepts().WhereEq("id", f.ParentID).Exists(ctx)
			if err != nil {
				return err
			}
			if !exists {
				return field.Fail("上级部门不存在。")
			}
			return nil
		})),
		rule.Field(&f.Name, rule.Required, rule.Max(100), model.Unique[models.Dept]("name")),
		rule.Field(&f.Code, rule.Required, rule.Max(100), model.Unique[models.Dept]("code")),
		rule.Field(&f.Type, rule.Required, rule.In(0, 1, 2)),
		rule.Field(&f.Sort, rule.Required, rule.Min(0)),
		rule.Field(&f.Phone, rule.Max(20)),
		rule.Field(&f.Email, rule.Email, rule.Max(50)),
		rule.Field(&f.Address, rule.Max(255)),
		rule.Field(&f.Remark, rule.Max(255)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
	)
}

type UpdateInput struct {
	Name    string  `json:"name"`
	Code    string  `json:"code"`
	Type    int     `json:"type"`
	Sort    int     `json:"sort"`
	Phone   *string `json:"phone"`
	Email   *string `json:"email"`
	Address *string `json:"address"`
	Remark  *string `json:"remark"`
	Status  int     `json:"status"`
}

func (f *UpdateInput) Rules(r *web.Request) (validation.Rules, error) {
	deptID, err := r.PathInt("dept")
	if err != nil {
		return validation.Rules{}, err
	}

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(100), model.Unique[models.Dept]("name").Ignore(deptID)),
		rule.Field(&f.Code, rule.Required, rule.Max(100), model.Unique[models.Dept]("code").Ignore(deptID)),
		rule.Field(&f.Type, rule.Required, rule.In(0, 1, 2)),
		rule.Field(&f.Sort, rule.Required, rule.Min(0)),
		rule.Field(&f.Phone, rule.Max(20)),
		rule.Field(&f.Email, rule.Email, rule.Max(50)),
		rule.Field(&f.Address, rule.Max(255)),
		rule.Field(&f.Remark, rule.Max(255)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
	), nil
}

type DestroyInput struct {
	IDs []int64 `json:"ids"`
}

func (f *DestroyInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.IDs, rule.Required, rule.Min(1), rule.Each(model.Exists[models.Dept]("id").Where("deleted_at", nil))),
	)
}

func Index(r *web.Request) *web.Response {
	depts, err := models.ActiveDepts().
		OrderByDesc("sort").
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": models.BuildDeptTree(depts, 0),
	})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[StoreInput]()
	if err != nil {
		return web.Fail(err)
	}

	dept := models.Dept{
		ParentID: form.ParentID,
		Name:     form.Name,
		Code:     form.Code,
		Type:     form.Type,
		Sort:     form.Sort,
		Phone:    form.Phone,
		Email:    form.Email,
		Address:  form.Address,
		Remark:   form.Remark,
		Status:   form.Status,
	}
	if err := model.Create(r, &dept); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    dept,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	deptID, err := r.PathInt("dept")
	if err != nil {
		return web.Fail(err)
	}

	dept, err := models.ActiveDepts().Find(r, deptID)
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateInput]()
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &dept, db.Values{
		"name":    form.Name,
		"code":    form.Code,
		"type":    form.Type,
		"sort":    form.Sort,
		"phone":   form.Phone,
		"email":   form.Email,
		"address": form.Address,
		"remark":  form.Remark,
		"status":  form.Status,
	}); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    dept,
	})
}

func Destroy(r *web.Request) *web.Response {
	form, err := r.Validate[DestroyInput]()
	if err != nil {
		return web.Fail(err)
	}

	hasChildren, err := models.ActiveDepts().WhereIn("parent_id", form.IDs).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if hasChildren {
		return web.JSON(map[string]any{
			"message": "存在下级部门的部门无法删除",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	now := date.Now(r)
	if _, err := models.ActiveDepts().WhereIn("id", form.IDs).Update(r, db.Values{"deleted_at": now}); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func Users(r *web.Request) *web.Response {
	deptID, err := r.PathInt("dept")
	if err != nil {
		return web.Fail(err)
	}

	if _, err := models.ActiveDepts().Find(r, deptID); err != nil {
		return web.Fail(err)
	}

	q := models.ActiveAdmins().WhereEq("dept_id", deptID).OrderBy("id")
	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	if err := models.PopulateAdminsComputed(r, page.Data); err != nil {
		return web.Fail(err)
	}

	return web.JSON(page)
}
