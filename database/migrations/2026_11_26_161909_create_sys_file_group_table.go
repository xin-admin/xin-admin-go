package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysFileGroupTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_file_group", func(table *schema.Blueprint) {
		table.ID()
		table.BigInteger("parent_id").Default(0).Comment("父级分组ID")
		table.String("name").Length(50).Comment("分组名称")
		table.Integer("sort").Default(0).Comment("排序")
		table.String("describe").Length(500).Nullable().Comment("分组描述")
		table.Timestamps()
		table.Comment("系统文件分组表")
	})
}
