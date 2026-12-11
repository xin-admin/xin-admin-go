package models

import (
	"context"
	"time"

	"go.laravel.com/db"

	"app/support/adminperm"
)

type Role struct {
	ID          int64     `json:"id"`
	Name        string    `json:"name"`
	Sort        int       `json:"sort"`
	Description string    `json:"description"`
	Status      int       `json:"status"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`

	CountUser   int      `json:"count_user" db:"-"`
	Permissions []string `json:"permissions" db:"-"`

	Admins []Admin `json:"-" model:"belongs_to_many,table=admins_user_role,parent_column=role_id,related_column=user_id"`
}

func (Role) TableName() string {
	return "admins_role"
}

func PopulateRolesComputed(ctx context.Context, roles []Role) error {
	if len(roles) == 0 {
		return nil
	}

	ids := make([]int64, len(roles))
	for i := range roles {
		ids[i] = roles[i].ID
	}

	type countRow struct {
		RoleID int64 `db:"role_id"`
		Cnt    int   `db:"cnt"`
	}

	counts, err := db.Table("admins_user_role").
		Join("admins", "admins.id", "=", "admins_user_role.user_id").
		WhereIn("admins_user_role.role_id", ids).
		WhereNull("admins.deleted_at").
		Select("admins_user_role.role_id").
		SelectRaw("COUNT(*) as cnt").
		GroupBy("admins_user_role.role_id").
		Get[countRow](ctx)
	if err != nil {
		return err
	}

	countMap := make(map[int64]int, len(counts))
	for _, row := range counts {
		countMap[row.RoleID] = row.Cnt
	}

	type permRow struct {
		RoleID     int64  `db:"role_id"`
		Permission string `db:"permission"`
	}

	permRows, err := db.Table("admins_role_permission").
		WhereIn("role_id", ids).
		Select("role_id", "permission").
		Get[permRow](ctx)
	if err != nil {
		return err
	}

	permMap := make(map[int64][]string, len(roles))
	for _, row := range permRows {
		permMap[row.RoleID] = append(permMap[row.RoleID], row.Permission)
	}

	for i := range roles {
		roles[i].CountUser = countMap[roles[i].ID]
		if roles[i].ID == 1 {
			roles[i].Permissions = adminperm.AllValues()
		} else if p := permMap[roles[i].ID]; p != nil {
			roles[i].Permissions = p
		} else {
			roles[i].Permissions = []string{}
		}
	}

	return nil
}

func SyncRolePermissions(ctx context.Context, roleID int64, permissions []string) error {
	seen := make(map[string]struct{}, len(permissions))
	unique := make([]string, 0, len(permissions))
	for _, p := range permissions {
		if _, ok := seen[p]; ok {
			continue
		}
		seen[p] = struct{}{}
		unique = append(unique, p)
	}

	return db.Transaction(ctx, func(ctx context.Context) error {
		if _, err := db.Table("admins_role_permission").WhereEq("role_id", roleID).Delete(ctx); err != nil {
			return err
		}

		if len(unique) == 0 {
			return nil
		}

		rows := make([]db.Values, len(unique))
		for i, p := range unique {
			rows[i] = db.Values{
				"role_id":    roleID,
				"permission": p,
			}
		}

		return db.Table("admins_role_permission").Insert(ctx, rows...)
	})
}
