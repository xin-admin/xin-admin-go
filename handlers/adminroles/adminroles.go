package adminroles

import (
	"context"
	"net/http"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/adminperm"
	"app/support/tablequery"
)

type StoreInput struct {
	Name        string  `json:"name"`
	Sort        int     `json:"sort"`
	Description *string `json:"description"`
	Status      int     `json:"status"`
}

func (f *StoreInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(20), model.Unique[models.Role]("name")),
		rule.Field(&f.Sort, rule.Required, rule.Min(0)),
		rule.Field(&f.Description, rule.Max(100)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
	)
}

type UpdateInput struct {
	Name        string  `json:"name"`
	Sort        int     `json:"sort"`
	Description *string `json:"description"`
	Status      int     `json:"status"`
}

func (f *UpdateInput) Rules(r *web.Request) (validation.Rules, error) {
	roleID, err := r.PathInt("role")
	if err != nil {
		return validation.Rules{}, err
	}

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(20), model.Unique[models.Role]("name").Ignore(roleID)),
		rule.Field(&f.Sort, rule.Required, rule.Min(0)),
		rule.Field(&f.Description, rule.Max(100)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
	), nil
}

type SetPermissionsInput struct {
	RoleID      int64    `json:"role_id"`
	Permissions []string `json:"permissions"`
}

func (f *SetPermissionsInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.RoleID, rule.Required, model.Exists[models.Role]("id")),
		rule.Field(&f.Permissions, rule.Present, rule.Each(rule.Required, rule.Func(func(_ context.Context, field validation.Field) error {
			if !adminperm.IsValid(field.String()) {
				return field.Fail("权限标识无效。")
			}
			return nil
		}))),
	)
}

func Index(r *web.Request) *web.Response {
	q := model.Query[models.Role]()
	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields: map[string]string{
			"status": "=",
			"name":   "like",
		},
		QuickSearchFields: []string{"name", "description"},
		FilterableColumns: []string{"status"},
		SortableColumns:   []string{"id", "sort", "status", "created_at"},
	})
	if !hasSorter {
		q = q.OrderBy("sort").OrderBy("id")
	}

	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	if err := models.PopulateRolesComputed(r, page.Data); err != nil {
		return web.Fail(err)
	}

	return web.JSON(page)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[StoreInput]()
	if err != nil {
		return web.Fail(err)
	}

	desc := ""
	if form.Description != nil {
		desc = *form.Description
	}

	role := models.Role{
		Name:        form.Name,
		Sort:        form.Sort,
		Description: desc,
		Status:      form.Status,
	}
	if err := model.Create(r, &role); err != nil {
		return web.Fail(err)
	}

	list := []models.Role{role}
	if err := models.PopulateRolesComputed(r, list); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    list[0],
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	roleID, err := r.PathInt("role")
	if err != nil {
		return web.Fail(err)
	}

	role, err := model.Query[models.Role]().Find(r, roleID)
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateInput]()
	if err != nil {
		return web.Fail(err)
	}

	desc := ""
	if form.Description != nil {
		desc = *form.Description
	}

	if err := model.Update(r, &role, db.Values{
		"name":        form.Name,
		"sort":        form.Sort,
		"description": desc,
		"status":      form.Status,
	}); err != nil {
		return web.Fail(err)
	}

	list := []models.Role{role}
	if err := models.PopulateRolesComputed(r, list); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    list[0],
	})
}

func Destroy(r *web.Request) *web.Response {
	roleID, err := r.PathInt("role")
	if err != nil {
		return web.Fail(err)
	}

	role, err := model.Query[models.Role]().Find(r, roleID)
	if err != nil {
		return web.Fail(err)
	}

	list := []models.Role{role}
	if err := models.PopulateRolesComputed(r, list); err != nil {
		return web.Fail(err)
	}
	if list[0].CountUser > 0 {
		return web.JSON(map[string]any{
			"message": "该角色下存在用户，无法删除",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	if _, err := db.Table("admins_role_permission").WhereEq("role_id", role.ID).Delete(r); err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &role); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func Users(r *web.Request) *web.Response {
	roleID, err := r.PathInt("role")
	if err != nil {
		return web.Fail(err)
	}

	if _, err := model.Query[models.Role]().Find(r, roleID); err != nil {
		return web.Fail(err)
	}

	adminIDs, err := db.Table("admins_user_role").WhereEq("role_id", roleID).Pluck[int64](r, "user_id")
	if err != nil {
		return web.Fail(err)
	}

	if len(adminIDs) == 0 {
		return web.JSON(tablequery.PageResponse[models.Admin]{
			Data:     []models.Admin{},
			Total:    0,
			PageSize: tablequery.PageSize(r, 15),
			Current:  1,
		})
	}

	q := models.ActiveAdmins().WhereIn("id", adminIDs).OrderBy("id")
	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	if err := models.PopulateAdminsComputed(r, page.Data); err != nil {
		return web.Fail(err)
	}

	return web.JSON(page)
}

func ToggleStatus(r *web.Request) *web.Response {
	roleID, err := r.PathInt("role")
	if err != nil {
		return web.Fail(err)
	}

	role, err := model.Query[models.Role]().Find(r, roleID)
	if err != nil {
		return web.Fail(err)
	}

	nextStatus := 1
	if role.Status == 1 {
		nextStatus = 0
	}

	if err := model.Update(r, &role, db.Values{"status": nextStatus}); err != nil {
		return web.Fail(err)
	}

	list := []models.Role{role}
	if err := models.PopulateRolesComputed(r, list); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "状态更新成功",
		"data":    list[0],
	})
}

func PermissionTree(r *web.Request) *web.Response {
	return web.JSON(map[string]any{
		"data": adminperm.Tree(),
	})
}

func SetPermissions(r *web.Request) *web.Response {
	form, err := r.Validate[SetPermissionsInput]()
	if err != nil {
		return web.Fail(err)
	}

	if form.RoleID == 1 {
		return web.JSON(map[string]any{
			"message": "超级管理员不能修改权限",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	if _, err := model.Query[models.Role]().Find(r, form.RoleID); err != nil {
		return web.Fail(err)
	}

	if err := models.SyncRolePermissions(r, form.RoleID, form.Permissions); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "权限分配成功",
	})
}
