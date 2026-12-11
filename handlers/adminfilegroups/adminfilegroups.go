package adminfilegroups

import (
	"context"
	"net/http"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/tablequery"
)

type StoreInput struct {
	ParentID int64   `json:"parent_id"`
	Name     string  `json:"name"`
	Describe *string `json:"describe"`
	Sort     *int    `json:"sort"`
}

func (f *StoreInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ParentID, rule.Required, rule.Func(func(ctx context.Context, field validation.Field) error {
			if f.ParentID == 0 {
				return nil
			}
			exists, err := model.Query[models.FileGroup]().WhereEq("id", f.ParentID).Exists(ctx)
			if err != nil {
				return err
			}
			if !exists {
				return field.Fail("上级分组不存在。")
			}
			return nil
		})),
		rule.Field(&f.Name, rule.Required, rule.Max(50)),
		rule.Field(&f.Describe, rule.Max(500)),
		rule.Field(&f.Sort, rule.Min(0)),
	)
}

type UpdateInput struct {
	Name     string  `json:"name"`
	Describe *string `json:"describe"`
	Sort     *int    `json:"sort"`
}

func (f *UpdateInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(50)),
		rule.Field(&f.Describe, rule.Max(500)),
		rule.Field(&f.Sort, rule.Min(0)),
	)
}

func Index(r *web.Request) *web.Response {
	q := model.Query[models.FileGroup]().OrderBy("sort").OrderBy("id")
	keyword := strings.TrimSpace(r.URL.Query().Get("keywordSearch"))

	if keyword != "" {
		groups, err := q.Where("name", "like", "%"+tablequery.EscapeLike(keyword)+"%").Get(r)
		if err != nil {
			return web.Fail(err)
		}
		if err := models.PopulateFileGroupCounts(r, groups); err != nil {
			return web.Fail(err)
		}
		return web.JSON(map[string]any{"data": groups})
	}

	groups, err := q.Get(r)
	if err != nil {
		return web.Fail(err)
	}
	if err := models.PopulateFileGroupCounts(r, groups); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": models.BuildFileGroupTree(groups, 0),
	})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[StoreInput]()
	if err != nil {
		return web.Fail(err)
	}

	sort := 0
	if form.Sort != nil {
		sort = *form.Sort
	}

	group := models.FileGroup{
		ParentID: form.ParentID,
		Name:     form.Name,
		Describe: form.Describe,
		Sort:     sort,
	}
	if err := model.Create(r, &group); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    group,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	group, err := model.FromRoute[models.FileGroup](r, "group")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateInput]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{
		"name":     form.Name,
		"describe": form.Describe,
	}
	if form.Sort != nil {
		values["sort"] = *form.Sort
	}

	if err := model.Update(r, &group, values); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    group,
	})
}

func Destroy(r *web.Request) *web.Response {
	group, err := model.FromRoute[models.FileGroup](r, "group")
	if err != nil {
		return web.Fail(err)
	}

	hasFiles, err := models.ActiveFiles().WhereEq("group_id", group.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if hasFiles {
		return web.JSON(map[string]any{
			"message": "该分组下存在文件，无法删除",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	if err := model.Delete(r, &group); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}
