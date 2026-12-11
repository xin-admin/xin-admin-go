package admindictitems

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

type DictItemInput struct {
	DictID int64   `json:"dict_id"`
	Label  string  `json:"label"`
	Value  string  `json:"value"`
	Color  *string `json:"color"`
	Status int     `json:"status"`
	Sort   *int    `json:"sort"`
}

func (f *DictItemInput) Rules(r *web.Request) (validation.Rules, error) {
	uniqueValue := model.Unique[models.DictItem]("value").Where("dict_id", f.DictID)
	if id, err := r.PathInt("item"); err == nil && id > 0 {
		uniqueValue = uniqueValue.Ignore(id)
	}

	return validation.For(f,
		rule.Field(&f.DictID, rule.Required, model.Exists[models.Dict]("id")),
		rule.Field(&f.Label, rule.Required, rule.Max(100)),
		rule.Field(&f.Value, rule.Required, rule.Max(100), uniqueValue),
		rule.Field(&f.Color, rule.Max(50)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Sort, rule.Min(0)),
	), nil
}

func Index(r *web.Request) *web.Response {
	q := model.Query[models.DictItem]()
	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields: map[string]string{
			"dict_id": "=",
			"status":  "=",
		},
		QuickSearchFields: []string{"label", "value"},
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
	form, err := r.Validate[DictItemInput]()
	if err != nil {
		return web.Fail(err)
	}

	color := "default"
	if form.Color != nil && *form.Color != "" {
		color = *form.Color
	}

	sort := 0
	if form.Sort != nil {
		sort = *form.Sort
	}

	item := models.DictItem{
		DictID: form.DictID,
		Label:  form.Label,
		Value:  form.Value,
		Color:  color,
		Status: form.Status,
		Sort:   sort,
	}
	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    item,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.DictItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[DictItemInput]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{
		"dict_id": form.DictID,
		"label":   form.Label,
		"value":   form.Value,
		"status":  form.Status,
	}
	if form.Color != nil {
		values["color"] = *form.Color
	}
	if form.Sort != nil {
		values["sort"] = *form.Sort
	}

	if err := model.Update(r, &item, values); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    item,
	})
}

func Destroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.DictItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}
