package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAdminsRolePermissionTable(ctx context.Context) error {
	return schema.Create(ctx, "admins_role_permission", func(table *schema.Blueprint) {
		table.BigInteger("role_id").Unsigned().Comment("角色ID")
		table.String("permission").Length(100).Comment("权限标识")
		table.Primary("role_id", "permission").Name("admins_role_permission_primary")
		table.Comment("角色权限关联表")
	})
}
