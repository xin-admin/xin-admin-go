package models

import (
	"context"
	"slices"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/support/adminperm"
)

type Admin struct {
	ID              int64      `json:"id"`
	Username        string     `json:"username"`
	Password        string     `json:"-"`
	Nickname        string     `json:"nickname"`
	AvatarID        *int64     `json:"avatar_id"`
	Sex             int        `json:"sex"`
	Bio             *string    `json:"bio"`
	Mobile          string     `json:"mobile"`
	Email           string     `json:"email"`
	EmailVerifiedAt *time.Time `json:"email_verified_at,omitzero"`
	DeptID          int64      `json:"dept_id"`
	LoginIP         string     `json:"login_ip"`
	LoginTime       *time.Time `json:"login_time"`
	Status          int        `json:"status"`
	RememberToken   *string    `json:"-"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`
	DeletedAt       *time.Time `json:"-"`

	// Computed presentation fields matching XinAdmin frontend AdminRecord
	RoleIDs   []int64 `json:"role_id" db:"-"`
	DeptName  string  `json:"dept_name" db:"-"`
	AvatarURL string  `json:"avatar_url" db:"-"`

	Roles        []Role        `json:"-" model:"belongs_to_many,table=admins_user_role,parent_column=user_id,related_column=role_id"`
	Dept         *Dept         `json:"-" model:"belongs_to,foreign_key=dept_id"`
	Avatar       *SysFile      `json:"-" model:"belongs_to,foreign_key=avatar_id"`
	LoginRecords []LoginRecord `json:"-" model:"has_many,foreign_key=user_id"`
}

func (Admin) TableName() string {
	return "admins"
}

func (a Admin) IsSuperAdmin() bool {
	return a.ID == 1
}

func ActiveAdmins() *model.Builder[Admin] {
	return model.Query[Admin]().WhereNull("deleted_at")
}

func (a *Admin) PopulateComputed(ctx context.Context) error {
	if err := model.LoadMissing(ctx, a, "dept", "avatar", "roles"); err != nil {
		return err
	}

	roleIDs := make([]int64, 0, len(a.Roles))
	for _, r := range a.Roles {
		roleIDs = append(roleIDs, r.ID)
	}
	a.RoleIDs = roleIDs

	if a.Dept != nil && a.Dept.DeletedAt == nil {
		a.DeptName = a.Dept.Name
	} else {
		a.DeptName = ""
	}

	if a.Avatar != nil && a.Avatar.DeletedAt == nil {
		a.Avatar.PopulateURLs(ctx)
		a.AvatarURL = a.Avatar.PreviewURL
	} else {
		a.AvatarURL = ""
	}

	return nil
}

func PopulateAdminsComputed(ctx context.Context, admins []Admin) error {
	if len(admins) == 0 {
		return nil
	}

	if err := model.LoadManyMissing(ctx, admins, "dept", "avatar", "roles"); err != nil {
		return err
	}

	for i := range admins {
		roleIDs := make([]int64, 0, len(admins[i].Roles))
		for _, r := range admins[i].Roles {
			roleIDs = append(roleIDs, r.ID)
		}
		admins[i].RoleIDs = roleIDs

		if admins[i].Dept != nil && admins[i].Dept.DeletedAt == nil {
			admins[i].DeptName = admins[i].Dept.Name
		}

		if admins[i].Avatar != nil && admins[i].Avatar.DeletedAt == nil {
			admins[i].Avatar.PopulateURLs(ctx)
			admins[i].AvatarURL = admins[i].Avatar.PreviewURL
		}
	}

	return nil
}

func (a *Admin) Access(ctx context.Context) ([]string, error) {
	if a.IsSuperAdmin() {
		return adminperm.AllValues(), nil
	}

	roleIDs, err := db.Table("admins_user_role").
		Join("admins_role", "admins_role.id", "=", "admins_user_role.role_id").
		WhereEq("admins_user_role.user_id", a.ID).
		WhereEq("admins_role.status", 1).
		Pluck[int64](ctx, "admins_role.id")
	if err != nil {
		return nil, err
	}

	if len(roleIDs) == 0 {
		return []string{}, nil
	}

	perms, err := db.Table("admins_role_permission").
		WhereIn("role_id", roleIDs).
		Pluck[string](ctx, "permission")
	if err != nil {
		return nil, err
	}

	seen := make(map[string]struct{}, len(perms))
	unique := make([]string, 0, len(perms))
	for _, p := range perms {
		if _, ok := seen[p]; !ok {
			seen[p] = struct{}{}
			unique = append(unique, p)
		}
	}

	return unique, nil
}

func (a *Admin) HasPermission(ctx context.Context, perm string) (bool, error) {
	if a.IsSuperAdmin() {
		return true, nil
	}

	access, err := a.Access(ctx)
	if err != nil {
		return false, err
	}

	return slices.Contains(access, perm), nil
}

func SyncAdminRoles(ctx context.Context, adminID int64, roleIDs []int64) error {
	return db.Transaction(ctx, func(ctx context.Context) error {
		if _, err := db.Table("admins_user_role").WhereEq("user_id", adminID).Delete(ctx); err != nil {
			return err
		}

		seen := make(map[int64]struct{}, len(roleIDs))
		rows := make([]db.Values, 0, len(roleIDs))
		for _, rid := range roleIDs {
			if _, ok := seen[rid]; ok {
				continue
			}
			seen[rid] = struct{}{}
			rows = append(rows, db.Values{
				"user_id": adminID,
				"role_id": rid,
			})
		}

		if len(rows) == 0 {
			return nil
		}

		return db.Table("admins_user_role").Insert(ctx, rows...)
	})
}
