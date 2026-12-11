package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAdminsUserRoleTable(ctx context.Context) error {
	return schema.Create(ctx, "admins_user_role", func(table *schema.Blueprint) {
		table.BigInteger("user_id").Comment("用户ID")
		table.BigInteger("role_id").Comment("角色ID")
		table.Unique("user_id", "role_id").Name("user_role_unique")
		table.Comment("系统用户角色关联表")
	})
}
