package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createAdminsLoginRecordTable(ctx context.Context) error {
	return schema.Create(ctx, "admins_login_record", func(table *schema.Blueprint) {
		table.ID()
		table.String("username").Length(20).Default("").Comment("用户名")
		table.BigInteger("user_id").Comment("用户ID")
		table.String("ipaddr").Length(60).Default("").Comment("登录IP")
		table.String("login_location").Length(255).Default("").Comment("登录地点")
		table.String("browser").Length(255).Default("").Comment("浏览器")
		table.String("os").Length(255).Default("").Comment("操作系统")
		table.String("status").Length(1).Default("0").Comment("登录状态（0成功 1失败）")
		table.String("msg").Length(255).Default("").Comment("提示消息")
		table.Timestamp("login_time").Comment("登录时间")
		table.Comment("系统用户登录日志表")
	})
}
