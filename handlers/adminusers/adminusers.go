package adminusers

import (
	"net/http"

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
	Username   string  `json:"username"`
	Nickname   string  `json:"nickname"`
	Sex        int     `json:"sex"`
	Bio        *string `json:"bio"`
	Mobile     string  `json:"mobile"`
	Email      string  `json:"email" transform:"lowercase"`
	DeptID     int64   `json:"dept_id"`
	RoleIDs    []int64 `json:"role_id"`
	Status     int     `json:"status"`
	Password   string  `json:"password"`
	RePassword string  `json:"rePassword"`
}

func (f *StoreInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Username, rule.Required, rule.Max(20), model.Unique[models.Admin]("username")),
		rule.Field(&f.Nickname, rule.Required, rule.Max(20)),
		rule.Field(&f.Sex, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Bio, rule.Max(255)),
		rule.Field(&f.Mobile, rule.Required, rule.Max(20)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(50), model.Unique[models.Admin]("email")),
		rule.Field(&f.DeptID, rule.Required, model.Exists[models.Dept]("id").Where("deleted_at", nil)),
		rule.Field(&f.RoleIDs, rule.Required, rule.Each(model.Exists[models.Role]("id"))),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Password, rule.Required, rule.Min(6), rule.Max(20), hash.Password),
		rule.Field(&f.RePassword, rule.Required, rule.Same(&f.Password)),
	)
}

type UpdateInput struct {
	Username string  `json:"username"`
	Nickname string  `json:"nickname"`
	Sex      int     `json:"sex"`
	Bio      *string `json:"bio"`
	Mobile   string  `json:"mobile"`
	Email    string  `json:"email" transform:"lowercase"`
	DeptID   int64   `json:"dept_id"`
	RoleIDs  []int64 `json:"role_id"`
	Status   int     `json:"status"`
}

func (f *UpdateInput) Rules(r *web.Request) (validation.Rules, error) {
	adminID, err := r.PathInt("admin")
	if err != nil {
		return validation.Rules{}, err
	}

	return validation.For(f,
		rule.Field(&f.Username, rule.Required, rule.Max(20), model.Unique[models.Admin]("username").Ignore(adminID)),
		rule.Field(&f.Nickname, rule.Required, rule.Max(20)),
		rule.Field(&f.Sex, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Bio, rule.Max(255)),
		rule.Field(&f.Mobile, rule.Required, rule.Max(20)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(50), model.Unique[models.Admin]("email").Ignore(adminID)),
		rule.Field(&f.DeptID, rule.Required, model.Exists[models.Dept]("id").Where("deleted_at", nil)),
		rule.Field(&f.RoleIDs, rule.Required, rule.Each(model.Exists[models.Role]("id"))),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
	), nil
}

type ResetPasswordInput struct {
	ID         int64  `json:"id"`
	Password   string `json:"password"`
	RePassword string `json:"rePassword"`
}

func (f *ResetPasswordInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ID, rule.Required, model.Exists[models.Admin]("id").Where("deleted_at", nil)),
		rule.Field(&f.Password, rule.Required, rule.Min(6), rule.Max(20), hash.Password),
		rule.Field(&f.RePassword, rule.Required, rule.Same(&f.Password)),
	)
}

func Index(r *web.Request) *web.Response {
	q := models.ActiveAdmins()

	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields: map[string]string{
			"username": "like",
			"nickname": "like",
			"email":    "like",
			"mobile":   "like",
			"dept_id":  "=",
			"status":   "=",
		},
		QuickSearchFields: []string{"username", "nickname", "email", "mobile"},
		FilterableColumns: []string{"status", "sex", "dept_id"},
		SortableColumns:   []string{"id", "username", "nickname", "status", "login_time", "created_at"},
	})
	if !hasSorter {
		q = q.OrderBy("id")
	}

	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	if err := models.PopulateAdminsComputed(r, page.Data); err != nil {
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

	admin := models.Admin{
		Username: form.Username,
		Password: hashed,
		Nickname: form.Nickname,
		Sex:      form.Sex,
		Bio:      form.Bio,
		Mobile:   form.Mobile,
		Email:    form.Email,
		DeptID:   form.DeptID,
		Status:   form.Status,
	}
	if err := model.Create(r, &admin); err != nil {
		return web.Fail(err)
	}

	if err := models.SyncAdminRoles(r, admin.ID, form.RoleIDs); err != nil {
		return web.Fail(err)
	}

	if err := admin.PopulateComputed(r); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    admin,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	adminID, err := r.PathInt("admin")
	if err != nil {
		return web.Fail(err)
	}

	admin, err := models.ActiveAdmins().Find(r, adminID)
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateInput]()
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &admin, db.Values{
		"username": form.Username,
		"nickname": form.Nickname,
		"sex":      form.Sex,
		"bio":      form.Bio,
		"mobile":   form.Mobile,
		"email":    form.Email,
		"dept_id":  form.DeptID,
		"status":   form.Status,
	}); err != nil {
		return web.Fail(err)
	}

	if err := models.SyncAdminRoles(r, admin.ID, form.RoleIDs); err != nil {
		return web.Fail(err)
	}

	admin.Roles = nil
	admin.Dept = nil
	if err := admin.PopulateComputed(r); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    admin,
	})
}

func Destroy(r *web.Request) *web.Response {
	adminID, err := r.PathInt("admin")
	if err != nil {
		return web.Fail(err)
	}

	if adminID == 1 {
		return web.JSON(map[string]any{
			"message": "不能删除系统超级管理员！",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	admin, err := models.ActiveAdmins().Find(r, adminID)
	if err != nil {
		return web.Fail(err)
	}

	if _, err := db.Table("admins_user_role").WhereEq("user_id", admin.ID).Delete(r); err != nil {
		return web.Fail(err)
	}

	now := date.Now(r)
	if err := model.Update(r, &admin, db.Values{"deleted_at": now}); err != nil {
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

	admin, err := models.ActiveAdmins().Find(r, form.ID)
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &admin, db.Values{"password": hashed}); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "密码重置成功",
	})
}

func Roles(r *web.Request) *web.Response {
	roles, err := model.Query[models.Role]().
		WhereEq("status", 1).
		OrderBy("sort").
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	type roleOption struct {
		RoleID int64  `json:"role_id"`
		Name   string `json:"name"`
	}

	options := make([]roleOption, len(roles))
	for i, role := range roles {
		options[i] = roleOption{RoleID: role.ID, Name: role.Name}
	}

	return web.JSON(map[string]any{
		"data": options,
	})
}

func Depts(r *web.Request) *web.Response {
	depts, err := models.ActiveDepts().
		WhereEq("status", 0).
		OrderBy("sort").
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	type deptNode struct {
		DeptID   int64      `json:"dept_id"`
		ParentID int64      `json:"parent_id"`
		Name     string     `json:"name"`
		Children []deptNode `json:"children,omitzero"`
	}

	var build func(parentID int64) []deptNode
	build = func(parentID int64) []deptNode {
		nodes := make([]deptNode, 0)
		for _, d := range depts {
			if d.ParentID != parentID {
				continue
			}
			node := deptNode{
				DeptID:   d.ID,
				ParentID: d.ParentID,
				Name:     d.Name,
			}
			children := build(d.ID)
			if len(children) > 0 {
				node.Children = children
			}
			nodes = append(nodes, node)
		}
		return nodes
	}

	return web.JSON(map[string]any{
		"data": build(0),
	})
}
