package seeders

import (
	"context"
	"errors"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
	"app/support/adminperm"
)

func adminSystem(ctx context.Context) error {
	if err := seedDepts(ctx); err != nil {
		return err
	}
	if err := seedRoles(ctx); err != nil {
		return err
	}
	return seedAdmins(ctx)
}

func seedDepts(ctx context.Context) error {
	hq, err := firstOrCreateDept(ctx, models.Dept{
		ParentID: 0,
		Name:     "Xin Admin 总公司",
		Code:     "A01",
		Type:     0,
		Sort:     0,
		Status:   0,
	})
	if err != nil {
		return err
	}

	children := []models.Dept{
		{ParentID: hq.ID, Name: "研发部", Code: "A01-B01", Type: 1, Sort: 1, Status: 0},
		{ParentID: hq.ID, Name: "财务部", Code: "A01-B02", Type: 1, Sort: 2, Status: 0},
		{ParentID: hq.ID, Name: "运营部", Code: "A01-B03", Type: 1, Sort: 3, Status: 0},
	}

	for _, child := range children {
		if _, err := firstOrCreateDept(ctx, child); err != nil {
			return err
		}
	}

	_, err = firstOrCreateDept(ctx, models.Dept{
		ParentID: 0,
		Name:     "分公司",
		Code:     "B01",
		Type:     0,
		Sort:     1,
		Status:   0,
	})
	return err
}

func firstOrCreateDept(ctx context.Context, dept models.Dept) (models.Dept, error) {
	existing, err := model.Query[models.Dept]().WhereEq("code", dept.Code).First(ctx)
	if err == nil {
		return existing, nil
	}
	if _, ok := errors.AsType[*db.NotFoundError](err); !ok {
		return models.Dept{}, err
	}
	if err := model.Create(ctx, &dept); err != nil {
		return models.Dept{}, err
	}
	return dept, nil
}

func seedRoles(ctx context.Context) error {
	roles := []models.Role{
		{Name: "超级管理员", Sort: 0, Description: "拥有系统全部权限", Status: 1},
		{Name: "财务", Sort: 1, Description: "财务人员角色", Status: 1},
		{Name: "电商总监", Sort: 2, Description: "电商业务管理角色", Status: 1},
		{Name: "市场运营", Sort: 3, Description: "市场与运营角色", Status: 1},
	}

	for _, r := range roles {
		if _, err := firstOrCreateRole(ctx, r); err != nil {
			return err
		}
	}

	superRole, err := model.Query[models.Role]().WhereEq("name", "超级管理员").First(ctx)
	if err == nil {
		if err := models.SyncRolePermissions(ctx, superRole.ID, adminperm.AllValues()); err != nil {
			return err
		}
	}

	financeRole, err := model.Query[models.Role]().WhereEq("name", "财务").First(ctx)
	if err == nil {
		exists, err := db.Table("admins_role_permission").WhereEq("role_id", financeRole.ID).Exists(ctx)
		if err != nil {
			return err
		}
		if !exists {
			if err := models.SyncRolePermissions(ctx, financeRole.ID, []string{
				string(adminperm.UserQuery),
				string(adminperm.DeptQuery),
				string(adminperm.DeptUsers),
			}); err != nil {
				return err
			}
		}
	}

	return nil
}

func firstOrCreateRole(ctx context.Context, role models.Role) (models.Role, error) {
	existing, err := model.Query[models.Role]().WhereEq("name", role.Name).First(ctx)
	if err == nil {
		return existing, nil
	}
	if _, ok := errors.AsType[*db.NotFoundError](err); !ok {
		return models.Role{}, err
	}
	if err := model.Create(ctx, &role); err != nil {
		return models.Role{}, err
	}
	return role, nil
}

func seedAdmins(ctx context.Context) error {
	var defaultDeptID int64
	if dept, err := model.Query[models.Dept]().WhereEq("code", "A01").First(ctx); err == nil {
		defaultDeptID = dept.ID
	}

	var financeDeptID int64
	if dept, err := model.Query[models.Dept]().WhereEq("code", "A01-B02").First(ctx); err == nil {
		financeDeptID = dept.ID
	}

	passwordHash, err := hash.Make(ctx, "password")
	if err != nil {
		return err
	}

	superAdmin, err := firstOrCreateAdmin(ctx, models.Admin{
		Username: "admin",
		Nickname: "管理员",
		Email:    "admin@example.com",
		Password: passwordHash,
		DeptID:   defaultDeptID,
		Status:   1,
	})
	if err != nil {
		return err
	}

	if superRole, err := model.Query[models.Role]().WhereEq("name", "超级管理员").First(ctx); err == nil {
		_, err := db.Table("admins_user_role").InsertOrIgnore(ctx, db.Values{
			"user_id": superAdmin.ID,
			"role_id": superRole.ID,
		})
		if err != nil {
			return err
		}
	}

	financeAdmin, err := firstOrCreateAdmin(ctx, models.Admin{
		Username: "finance",
		Nickname: "财务",
		Email:    "finance@example.com",
		Password: passwordHash,
		DeptID:   financeDeptID,
		Status:   1,
	})
	if err != nil {
		return err
	}

	if financeRole, err := model.Query[models.Role]().WhereEq("name", "财务").First(ctx); err == nil {
		_, err := db.Table("admins_user_role").InsertOrIgnore(ctx, db.Values{
			"user_id": financeAdmin.ID,
			"role_id": financeRole.ID,
		})
		if err != nil {
			return err
		}
	}

	return nil
}

func firstOrCreateAdmin(ctx context.Context, admin models.Admin) (models.Admin, error) {
	existing, err := model.Query[models.Admin]().WhereEq("email", admin.Email).First(ctx)
	if err == nil {
		return existing, nil
	}
	if _, ok := errors.AsType[*db.NotFoundError](err); !ok {
		return models.Admin{}, err
	}
	if err := model.Create(ctx, &admin); err != nil {
		return models.Admin{}, err
	}
	return admin, nil
}
