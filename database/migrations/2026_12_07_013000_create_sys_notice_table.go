package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysNoticeTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_notice", func(table *schema.Blueprint) {
		table.ID()
		table.String("title").Length(100).Comment("公告标题")
		table.TinyInteger("type").Unsigned().Default(1).Index().Comment("公告类型（1通知 2公告）")
		table.LongText("content").Nullable().Comment("公告内容")
		table.TinyInteger("status").Unsigned().Default(0).Index().Comment("公告状态（0正常 1关闭）")
		table.BigInteger("creator_id").Unsigned().Nullable().Index().Comment("创建人ID")
		table.String("remark").Length(255).Nullable().Comment("备注")
		table.Timestamps()
		table.Comment("通知公告表")
	})
}
