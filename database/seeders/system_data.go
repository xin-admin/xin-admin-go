package seeders

import (
	"context"
	"errors"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
	"app/support/siteconfig"
)

func systemData(ctx context.Context) error {
	if err := seedSiteConfig(ctx); err != nil {
		return err
	}
	if err := seedDicts(ctx); err != nil {
		return err
	}
	if err := seedFileGroups(ctx); err != nil {
		return err
	}
	return seedNotices(ctx)
}

func seedSiteConfig(ctx context.Context) error {
	remark := "网站基础信息配置"
	webGroup, err := model.Query[models.SiteConfigGroup]().WhereEq("key", "web").First(ctx)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); !ok {
			return err
		}
		webGroup = models.SiteConfigGroup{
			Key:    "web",
			Title:  "网站设置",
			Remark: &remark,
		}
		if err := model.Create(ctx, &webGroup); err != nil {
			return err
		}
	}

	type seedItem struct {
		key    string
		title  string
		values string
		kind   siteconfig.Type
		sort   int
	}

	items := []seedItem{
		{key: "title", title: "网站标题", values: "Xin Admin", kind: siteconfig.Input, sort: 10},
		{key: "logo", title: "网站 Logo", values: "https://file.xinadmin.cn/file/favicons.ico", kind: siteconfig.Input, sort: 9},
		{key: "subtitle", title: "网站副标题", values: "Xin Admin 快速开发框架", kind: siteconfig.Input, sort: 8},
		{key: "describe", title: "网站描述", values: "没有描述", kind: siteconfig.TextArea, sort: 7},
	}

	empty := ""
	for _, it := range items {
		exists, err := model.Query[models.SiteConfigItem]().
			WhereEq("group_id", webGroup.ID).
			WhereEq("key", it.key).
			Exists(ctx)
		if err != nil {
			return err
		}
		if exists {
			continue
		}

		val := it.values
		item := models.SiteConfigItem{
			GroupID:  webGroup.ID,
			Key:      it.key,
			Title:    it.title,
			Describe: &empty,
			Values:   &val,
			Type:     string(it.kind),
			Sort:     it.sort,
		}
		if err := model.Create(ctx, &item); err != nil {
			return err
		}
	}

	return nil
}

func seedDicts(ctx context.Context) error {
	type dictItemSeed struct {
		label string
		value string
		color string
		sort  int
	}
	type dictSeed struct {
		name     string
		code     string
		describe string
		sort     int
		items    []dictItemSeed
	}

	dicts := []dictSeed{
		{
			name: "用户性别", code: "sys_user_sex", describe: "系统用户性别选项", sort: 1,
			items: []dictItemSeed{
				{label: "男", value: "0", color: "blue", sort: 1},
				{label: "女", value: "1", color: "pink", sort: 2},
				{label: "未知", value: "2", color: "default", sort: 3},
			},
		},
		{
			name: "显示状态", code: "sys_show_hide", describe: "菜单显示/隐藏状态", sort: 2,
			items: []dictItemSeed{
				{label: "显示", value: "0", color: "success", sort: 1},
				{label: "隐藏", value: "1", color: "default", sort: 2},
			},
		},
		{
			name: "启用状态", code: "sys_normal_disable", describe: "通用正常/停用状态", sort: 3,
			items: []dictItemSeed{
				{label: "正常", value: "0", color: "success", sort: 1},
				{label: "停用", value: "1", color: "error", sort: 2},
			},
		},
		{
			name: "权限类型", code: "sys_rule_type", describe: "菜单权限节点类型", sort: 4,
			items: []dictItemSeed{
				{label: "路由", value: "route", color: "processing", sort: 1},
				{label: "菜单", value: "menu", color: "success", sort: 2},
				{label: "权限", value: "rule", color: "warning", sort: 3},
			},
		},
		{
			name: "通知类型", code: "sys_notice_type", describe: "系统通知公告类型", sort: 5,
			items: []dictItemSeed{
				{label: "通知", value: "1", color: "warning", sort: 1},
				{label: "公告", value: "2", color: "success", sort: 2},
			},
		},
		{
			name: "通知状态", code: "sys_notice_status", describe: "系统通知公告状态", sort: 6,
			items: []dictItemSeed{
				{label: "正常", value: "0", color: "success", sort: 1},
				{label: "关闭", value: "1", color: "error", sort: 2},
			},
		},
	}

	for _, d := range dicts {
		dict, err := model.Query[models.Dict]().WhereEq("code", d.code).First(ctx)
		if err != nil {
			if _, ok := errors.AsType[*db.NotFoundError](err); !ok {
				return err
			}
			desc := d.describe
			dict = models.Dict{
				Name:     d.name,
				Code:     d.code,
				Describe: &desc,
				Status:   0,
				Sort:     d.sort,
			}
			if err := model.Create(ctx, &dict); err != nil {
				return err
			}
		}

		for _, it := range d.items {
			exists, err := model.Query[models.DictItem]().
				WhereEq("dict_id", dict.ID).
				WhereEq("value", it.value).
				Exists(ctx)
			if err != nil {
				return err
			}
			if exists {
				continue
			}

			item := models.DictItem{
				DictID: dict.ID,
				Label:  it.label,
				Value:  it.value,
				Color:  it.color,
				Status: 0,
				Sort:   it.sort,
			}
			if err := model.Create(ctx, &item); err != nil {
				return err
			}
		}
	}

	return nil
}

func seedFileGroups(ctx context.Context) error {
	groups := []struct {
		name     string
		sort     int
		describe string
	}{
		{name: "默认分组", sort: 1, describe: "系统默认文件分组"},
		{name: "用户头像", sort: 2, describe: "管理员与用户头像"},
		{name: "系统图片", sort: 3, describe: "系统静态图片资源"},
		{name: "用户上传", sort: 4, describe: "用户上传文件"},
		{name: "系统附件", sort: 5, describe: "文档与业务附件"},
		{name: "其他文件", sort: 6, describe: "其他类型文件"},
		{name: "临时文件", sort: 7, describe: "临时上传文件"},
	}

	for _, g := range groups {
		exists, err := model.Query[models.FileGroup]().
			WhereEq("name", g.name).
			WhereEq("parent_id", 0).
			Exists(ctx)
		if err != nil {
			return err
		}
		if exists {
			continue
		}

		desc := g.describe
		group := models.FileGroup{
			ParentID: 0,
			Name:     g.name,
			Sort:     g.sort,
			Describe: &desc,
		}
		if err := model.Create(ctx, &group); err != nil {
			return err
		}
	}

	return nil
}

func seedNotices(ctx context.Context) error {
	var creatorID *int64
	if admin, err := model.Query[models.Admin]().WhereEq("username", "admin").First(ctx); err == nil {
		id := admin.ID
		creatorID = &id
	}

	notices := []struct {
		title   string
		kind    int
		status  int
		content string
		remark  string
	}{
		{
			title:   "温馨提醒：XinAdmin V4 新版本已正式发布",
			kind:    models.NoticeTypeAnnouncement,
			status:  models.NoticeStatusNormal,
			content: "欢迎使用 XinAdmin V4 管理后台。\n\n本次更新内容包括：\n1. 新增前台用户管理与通知公告模块；\n2. 统一后台表格操作栏与默认居中排版；\n3. 升级外观与布局抽屉，支持四种导航模式实时切换。",
			remark:  "系统初始发布公告",
		},
		{
			title:   "维护通知：每周日凌晨 02:00 例行数据备份",
			kind:    models.NoticeTypeNotice,
			status:  models.NoticeStatusNormal,
			content: "为保障业务数据安全，系统将于每周日凌晨 02:00 - 02:30 进行数据库增量备份与日志归档。\n\n维护期间管理后台可正常访问，但建议避免在此时段执行大批量数据导入操作。",
			remark:  "例行运维通知",
		},
	}

	for _, n := range notices {
		exists, err := model.Query[models.Notice]().WhereEq("title", n.title).Exists(ctx)
		if err != nil {
			return err
		}
		if exists {
			continue
		}

		content := n.content
		remark := n.remark
		record := models.Notice{
			Title:     n.title,
			Type:      n.kind,
			Status:    n.status,
			Content:   &content,
			CreatorID: creatorID,
			Remark:    &remark,
		}
		if err := model.Create(ctx, &record); err != nil {
			return err
		}
	}

	return nil
}
