package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSysFileTable(ctx context.Context) error {
	return schema.Create(ctx, "sys_file", func(table *schema.Blueprint) {
		table.ID()
		table.BigInteger("group_id").Default(0).Index().Comment("所属分组ID")
		table.Integer("channel").Default(10).Comment("上传来源（10系统用户 20应用用户）")
		table.Integer("file_type").Comment("文件类型")
		table.String("file_name").Length(255).Comment("原始文件名")
		table.String("file_path").Length(255).Comment("存储路径")
		table.BigInteger("file_size").Unsigned().Comment("文件大小（字节）")
		table.String("file_ext").Length(20).Comment("文件扩展名")
		table.BigInteger("uploader_id").Unsigned().Nullable().Index().Comment("上传者ID")
		table.SoftDeletes()
		table.Timestamps()
		table.Comment("系统文件表")
	})
}
