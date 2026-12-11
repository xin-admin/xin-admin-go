package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysDictItemTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_dict_item", func(table *schema.Blueprint) {
		table.ID()
		table.BigInteger("dict_id").Unsigned().Index().Comment("所属字典ID")
		table.String("label").Length(100).Comment("字典项标签")
		table.String("value").Length(100).Comment("字典项值")
		table.String("color").Length(50).Default("default").Comment("展示颜色")
		table.TinyInteger("status").Unsigned().Default(0).Comment("状态（0正常 1停用）")
		table.Integer("sort").Unsigned().Default(0).Comment("排序")
		table.Timestamps()
		table.Comment("系统字典项表")
	})
}
