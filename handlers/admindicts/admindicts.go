package admindicts

import (
	"net/http"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/tablequery"
)

type DictInput struct {
	Name     string  `json:"name"`
	Code     string  `json:"code"`
	Describe *string `json:"describe"`
	Status   int     `json:"status"`
	Sort     *int    `json:"sort"`
}

func (f *DictInput) Rules(r *web.Request) (validation.Rules, error) {
	uniqueCode := model.Unique[models.Dict]("code")
	if id, err := r.PathInt("dict"); err == nil && id > 0 {
		uniqueCode = uniqueCode.Ignore(id)
	}

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(100)),
		rule.Field(&f.Code, rule.Required, rule.Max(100), uniqueCode),
		rule.Field(&f.Describe, rule.Max(500)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Sort, rule.Min(0)),
	), nil
}

func Index(r *web.Request) *web.Response {
	q := model.Query[models.Dict]()
	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields:      map[string]string{"status": "="},
		QuickSearchFields: []string{"name", "code", "describe"},
		FilterableColumns: []string{"status"},
		SortableColumns:   []string{"id", "sort", "status", "created_at"},
	})
	if !hasSorter {
		q = q.OrderBy("sort").OrderBy("id")
	}

	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(page)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[DictInput]()
	if err != nil {
		return web.Fail(err)
	}

	sort := 0
	if form.Sort != nil {
		sort = *form.Sort
	}

	dict := models.Dict{
		Name:     form.Name,
		Code:     form.Code,
		Describe: form.Describe,
		Status:   form.Status,
		Sort:     sort,
	}
	if err := model.Create(r, &dict); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    dict,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	dict, err := model.FromRoute[models.Dict](r, "dict")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[DictInput]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{
		"name":     form.Name,
		"code":     form.Code,
		"describe": form.Describe,
		"status":   form.Status,
	}
	if form.Sort != nil {
		values["sort"] = *form.Sort
	}

	if err := model.Update(r, &dict, values); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    dict,
	})
}

func Destroy(r *web.Request) *web.Response {
	dict, err := model.FromRoute[models.Dict](r, "dict")
	if err != nil {
		return web.Fail(err)
	}

	hasItems, err := model.Query[models.DictItem]().WhereEq("dict_id", dict.ID).Exists(r)
	if err != nil {
		return web.Fail(err)
	}
	if hasItems {
		return web.JSON(map[string]any{
			"message": "该字典下存在字典项，无法删除",
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	if err := model.Delete(r, &dict); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func All(r *web.Request) *web.Response {
	dicts, err := models.ActiveDictsWithItems(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": dicts,
	})
}
