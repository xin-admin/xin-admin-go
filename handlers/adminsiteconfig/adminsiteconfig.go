package adminsiteconfig

import (
	"context"
	"net/http"
	"regexp"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/services"
	"app/support/siteconfig"
	"app/support/tablequery"
)

var kvLinesPattern = regexp.MustCompile(`^([^=\r\n]+=[^=\r\n]+(\r?\n[^=\r\n]+=[^=\r\n]+)*)?$`)

type GroupInput struct {
	Key    string  `json:"key"`
	Title  string  `json:"title"`
	Remark *string `json:"remark"`
}

func (f *GroupInput) Rules(r *web.Request) (validation.Rules, error) {
	uniqueKey := model.Unique[models.SiteConfigGroup]("key")
	if id, err := r.PathInt("group"); err == nil && id > 0 {
		uniqueKey = uniqueKey.Ignore(id)
	}

	return validation.For(f,
		rule.Field(&f.Key, rule.Required, rule.Max(50), uniqueKey),
		rule.Field(&f.Title, rule.Required, rule.Max(50)),
		rule.Field(&f.Remark, rule.Max(255)),
	), nil
}

type ItemsQuery struct {
	GroupID int64 `json:"group_id"`
}

func (f *ItemsQuery) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.GroupID, rule.Required, model.Exists[models.SiteConfigGroup]("id")),
	)
}

type ItemInput struct {
	Title    string  `json:"title"`
	Key      string  `json:"key"`
	GroupID  int64   `json:"group_id"`
	Type     string  `json:"type"`
	Describe *string `json:"describe"`
	Options  *string `json:"options"`
	Props    *string `json:"props"`
	Sort     *int    `json:"sort"`
	Values   *string `json:"values"`
}

func (f *ItemInput) Rules(r *web.Request) (validation.Rules, error) {
	uniqueKey := model.Unique[models.SiteConfigItem]("key").Where("group_id", f.GroupID)
	if id, err := r.PathInt("item"); err == nil && id > 0 {
		uniqueKey = uniqueKey.Ignore(id)
	}

	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(50)),
		rule.Field(&f.Key, rule.Required, rule.Min(2), rule.Max(50), uniqueKey),
		rule.Field(&f.GroupID, rule.Required, model.Exists[models.SiteConfigGroup]("id")),
		rule.Field(&f.Type, rule.Required, rule.Func(func(_ context.Context, field validation.Field) error {
			if !siteconfig.IsValid(field.String()) {
				return field.Fail("设置类型不存在！")
			}
			return nil
		})),
		rule.Field(&f.Describe, rule.Max(500)),
		rule.Field(&f.Options, rule.Max(500), rule.Func(validateKVLines)),
		rule.Field(&f.Props, rule.Max(500), rule.Func(validateKVLines)),
		rule.Field(&f.Sort, rule.Min(0)),
	), nil
}

func validateKVLines(_ context.Context, field validation.Field) error {
	s := field.String()
	if s == "" {
		return nil
	}
	if !kvLinesPattern.MatchString(s) {
		return field.Fail("格式无效，每行须为 key=value 形式。")
	}
	return nil
}

type BatchSaveInput struct {
	Configs []services.SiteConfigSaveItem `json:"configs"`
}

func (f *BatchSaveInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Configs, rule.Required, rule.Min(1)),
	)
}

func Index(r *web.Request) *web.Response {
	data, err := services.From(r).SiteConfig.Group(r, "web")
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": data,
	})
}

func GroupsIndex(r *web.Request) *web.Response {
	q := model.Query[models.SiteConfigGroup]().OrderBy("id")
	if kw := strings.TrimSpace(r.URL.Query().Get("keywordSearch")); kw != "" {
		pattern := "%" + tablequery.EscapeLike(kw) + "%"
		q = q.WhereGroup(func(sub *model.Builder[models.SiteConfigGroup]) *model.Builder[models.SiteConfigGroup] {
			return sub.Where("title", "like", pattern).
				OrWhere("remark", "like", pattern).
				OrWhere("key", "like", pattern)
		})
	}

	groups, err := q.Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": groups,
	})
}

func GroupsStore(r *web.Request) *web.Response {
	form, err := r.Validate[GroupInput]()
	if err != nil {
		return web.Fail(err)
	}

	group := models.SiteConfigGroup{
		Key:    form.Key,
		Title:  form.Title,
		Remark: form.Remark,
	}
	if err := model.Create(r, &group); err != nil {
		return web.Fail(err)
	}

	_, _ = services.From(r).SiteConfig.Refresh(r)

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    group,
	}).WithStatus(http.StatusCreated)
}

func GroupsUpdate(r *web.Request) *web.Response {
	group, err := model.FromRoute[models.SiteConfigGroup](r, "group")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[GroupInput]()
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &group, db.Values{
		"key":    form.Key,
		"title":  form.Title,
		"remark": form.Remark,
	}); err != nil {
		return web.Fail(err)
	}

	_, _ = services.From(r).SiteConfig.Refresh(r)

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    group,
	})
}

func GroupsDestroy(r *web.Request) *web.Response {
	group, err := model.FromRoute[models.SiteConfigGroup](r, "group")
	if err != nil {
		return web.Fail(err)
	}

	hasItems, err := model.Query[models.SiteConfigItem]().WhereEq("group_id", group.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if hasItems {
		return web.JSON(map[string]any{
			"message": "该分组下存在配置项，无法删除",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	if err := model.Delete(r, &group); err != nil {
		return web.Fail(err)
	}

	_, _ = services.From(r).SiteConfig.Refresh(r)

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func ItemsIndex(r *web.Request) *web.Response {
	params, err := r.Query[ItemsQuery]()
	if err != nil {
		return web.Fail(err)
	}

	items, err := model.Query[models.SiteConfigItem]().
		WhereEq("group_id", params.GroupID).
		OrderByDesc("sort").
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": models.SiteConfigItemsToResponses(items),
	})
}

func ItemsStore(r *web.Request) *web.Response {
	form, err := r.Validate[ItemInput]()
	if err != nil {
		return web.Fail(err)
	}

	sort := 0
	if form.Sort != nil {
		sort = *form.Sort
	}

	item := models.SiteConfigItem{
		Title:    form.Title,
		Key:      form.Key,
		GroupID:  form.GroupID,
		Type:     form.Type,
		Describe: form.Describe,
		Options:  form.Options,
		Props:    form.Props,
		Sort:     sort,
		Values:   form.Values,
	}
	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	_, _ = services.From(r).SiteConfig.Refresh(r)

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    item.ToResponse(),
	}).WithStatus(http.StatusCreated)
}

func ItemsUpdate(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.SiteConfigItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[ItemInput]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{
		"title":    form.Title,
		"key":      form.Key,
		"group_id": form.GroupID,
		"type":     form.Type,
		"describe": form.Describe,
		"options":  form.Options,
		"props":    form.Props,
		"values":   form.Values,
	}
	if form.Sort != nil {
		values["sort"] = *form.Sort
	}

	if err := model.Update(r, &item, values); err != nil {
		return web.Fail(err)
	}

	_, _ = services.From(r).SiteConfig.Refresh(r)

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    item.ToResponse(),
	})
}

func ItemsDestroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.SiteConfigItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}

	_, _ = services.From(r).SiteConfig.Refresh(r)

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func ItemsSave(r *web.Request) *web.Response {
	form, err := r.Validate[BatchSaveInput]()
	if err != nil {
		return web.Fail(err)
	}

	errs, err := services.From(r).SiteConfig.BatchSave(r, form.Configs)
	if err != nil {
		return web.Fail(err)
	}
	if len(errs) > 0 {
		return web.JSON(map[string]any{
			"message": strings.Join(errs, "；"),
			"errors":  errs,
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	return web.JSON(map[string]any{
		"message": "配置保存成功",
	})
}

func ItemsRefreshCache(r *web.Request) *web.Response {
	if _, err := services.From(r).SiteConfig.Refresh(r); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "缓存刷新成功",
	})
}
