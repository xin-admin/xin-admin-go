package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysDictTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_dict", func(table *schema.Blueprint) {
		table.ID()
		table.String("name").Length(100).Comment("字典名称")
		table.String("code").Length(100).Unique().Comment("字典编码")
		table.String("describe").Length(500).Nullable().Comment("字典描述")
		table.TinyInteger("status").Unsigned().Default(0).Comment("状态（0正常 1停用）")
		table.Integer("sort").Unsigned().Default(0).Comment("排序")
		table.Timestamps()
		table.Comment("系统字典表")
	})
}
