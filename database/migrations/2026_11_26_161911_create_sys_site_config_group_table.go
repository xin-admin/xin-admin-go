package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysSiteConfigGroupTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_site_config_group", func(table *schema.Blueprint) {
		table.ID()
		table.String("title").Length(50).Comment("分组标题")
		table.String("key").Length(50).Unique().Comment("分组标识")
		table.String("remark").Length(255).Nullable().Comment("备注")
		table.Timestamps()
		table.Comment("站点配置分组表")
	})
}
