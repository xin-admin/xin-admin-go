package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAdminsDeptTable(ctx context.Context) error {
	return schema.Create(ctx, "admins_dept", func(table *schema.Blueprint) {
		table.ID()
		table.BigInteger("parent_id").Default(0).Comment("父级ID")
		table.String("name").Length(100).Default("").Comment("部门名称")
		table.String("code").Length(100).Unique().Default("").Comment("部门编码")
		table.TinyInteger("type").Default(0).Comment("部门类型 0：公司 1：部门 2：岗位")
		table.Integer("sort").Default(0).Comment("排序")
		table.String("phone").Length(20).Nullable().Default("").Comment("部门电话")
		table.String("email").Length(50).Nullable().Default("").Comment("部门邮箱")
		table.String("address").Length(255).Nullable().Default("").Comment("部门地址")
		table.String("remark").Length(255).Nullable().Default("").Comment("备注")
		table.Integer("status").Default(0).Comment("部门状态（0正常 1停用）")
		table.Timestamps()
		table.SoftDeletes()
		table.Comment("系统用户部门表")
	})
}
