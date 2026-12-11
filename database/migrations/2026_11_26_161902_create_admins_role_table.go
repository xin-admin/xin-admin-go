package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAdminsRoleTable(ctx context.Context) error {
	return schema.Create(ctx, "admins_role", func(table *schema.Blueprint) {
		table.ID()
		table.String("name").Length(20).Default("").Comment("角色名称")
		table.Integer("sort").Default(0).Comment("排序")
		table.String("description").Length(100).Default("").Comment("角色描述")
		table.Integer("status").Default(1).Comment("状态（1正常 0停用）")
		table.Timestamps()
		table.Comment("系统用户角色表")
	})
}
