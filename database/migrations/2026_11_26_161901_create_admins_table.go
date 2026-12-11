package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAdminsTable(ctx context.Context) error {
	return schema.Create(ctx, "admins", func(table *schema.Blueprint) {
		table.ID()
		table.String("username").Length(20).Unique().Comment("用户名")
		table.String("password").Length(100).Comment("密码")
		table.String("nickname").Length(20).Default("").Comment("昵称")
		table.BigInteger("avatar_id").Nullable().Comment("头像")
		table.Integer("sex").Default(0).Comment("性别（男、女）")
		table.String("bio").Length(255).Nullable().Default("").Comment("个人简介")
		table.String("mobile").Length(20).Default("").Comment("手机号")
		table.String("email").Length(50).Unique().Comment("邮箱")
		table.Timestamp("email_verified_at").Nullable()
		table.BigInteger("dept_id").Default(0).Comment("部门ID")
		table.String("login_ip").Length(60).Default("").Comment("最后登录IP")
		table.Timestamp("login_time").Nullable().Comment("最后登录时间")
		table.Integer("status").Default(1).Comment("状态（1正常 0停用）")
		table.RememberToken()
		table.Timestamps()
		table.SoftDeletes()
		table.Comment("系统用户表")
	})
}
