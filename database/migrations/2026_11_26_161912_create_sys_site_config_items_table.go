package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysSiteConfigItemsTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_site_config_items", func(table *schema.Blueprint) {
		table.ID()
		table.String("key").Length(50).Comment("配置键")
		table.String("title").Length(50).Comment("配置标题")
		table.String("describe").Length(500).Nullable().Default("").Comment("配置描述")
		table.Text("values").Nullable().Comment("配置值")
		table.String("type").Length(50).Comment("控件类型")
		table.String("options").Length(500).Nullable().Comment("选项配置")
		table.String("props").Length(500).Nullable().Comment("组件属性")
		table.BigInteger("group_id").Unsigned().Index().Comment("所属分组ID")
		table.Integer("sort").Default(0).Comment("排序")
		table.Timestamps()
		table.Unique("key", "group_id").Name("sys_site_config_items_key_group_unique")
		table.Comment("站点配置项表")
	})
}
