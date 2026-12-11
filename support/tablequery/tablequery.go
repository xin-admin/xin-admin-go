package tablequery

import (
	"encoding/json"
	"slices"
	"strconv"
	"strings"

	"go.laravel.com/model"
	"go.laravel.com/web"
)

type Options struct {
	SearchFields      map[string]string
	QuickSearchFields []string
	FilterableColumns []string
	SortableColumns   []string
}

type PageResponse[T any] struct {
	Data     []T `json:"data"`
	Total    int `json:"total"`
	PageSize int `json:"pageSize"`
	Current  int `json:"current"`
}

func Apply[T any](r *web.Request, q *model.Builder[T], opts Options) (*model.Builder[T], bool) {
	query := r.URL.Query()

	// 1. Multi-value filter (JSON: { column: [val1, val2] })
	if rawFilter := strings.TrimSpace(query.Get("filter")); rawFilter != "" && len(opts.FilterableColumns) > 0 {
		var filters map[string][]any
		if err := json.Unmarshal([]byte(rawFilter), &filters); err == nil {
			for col, vals := range filters {
				if len(vals) == 0 || !slices.Contains(opts.FilterableColumns, col) {
					continue
				}
				q = q.WhereIn(col, vals)
			}
		}
	}

	// 2. Explicit field searches
	for field, op := range opts.SearchFields {
		val := strings.TrimSpace(query.Get(field))
		if val == "" {
			continue
		}

		switch op {
		case "=", ">", "<>", "<", ">=", "<=":
			q = q.Where(field, op, val)
		case "like":
			q = q.Where(field, "like", "%"+EscapeLike(val)+"%")
		case "afterLike":
			q = q.Where(field, "like", EscapeLike(val)+"%")
		case "beforeLike":
			q = q.Where(field, "like", "%"+EscapeLike(val))
		}
	}

	// 3. Quick keyword search across multiple columns
	if kw := strings.TrimSpace(query.Get("keywordSearch")); kw != "" && len(opts.QuickSearchFields) > 0 {
		pattern := "%" + EscapeLike(kw) + "%"
		fields := opts.QuickSearchFields
		q = q.WhereGroup(func(sub *model.Builder[T]) *model.Builder[T] {
			for i, col := range fields {
				if i == 0 {
					sub = sub.Where(col, "like", pattern)
				} else {
					sub = sub.OrWhere(col, "like", pattern)
				}
			}
			return sub
		})
	}

	// 4. Sorter (JSON: { column: "ascend" | "descend" })
	hasValidSorter := false
	if rawSorter := strings.TrimSpace(query.Get("sorter")); rawSorter != "" && len(opts.SortableColumns) > 0 {
		var sorter map[string]string
		if err := json.Unmarshal([]byte(rawSorter), &sorter); err == nil {
			for col, dir := range sorter {
				if !slices.Contains(opts.SortableColumns, col) {
					continue
				}
				if dir == "ascend" {
					q = q.OrderBy(col)
				} else {
					q = q.OrderByDesc(col)
				}
				hasValidSorter = true
				break
			}
		}
	}

	return q, hasValidSorter
}

func PageSize(r *web.Request, defaultSize int) int {
	raw := strings.TrimSpace(r.URL.Query().Get("pageSize"))
	if raw == "" {
		return defaultSize
	}
	n, err := strconv.Atoi(raw)
	if err != nil || n < 1 {
		return defaultSize
	}
	if n > 100 {
		return 100
	}
	return n
}

func Paginate[T any](r *web.Request, q *model.Builder[T], defaultPageSize int) (PageResponse[T], error) {
	perPage := PageSize(r, defaultPageSize)
	page, err := q.Paginate(r, r.Page(perPage))
	if err != nil {
		return PageResponse[T]{}, err
	}

	items := page.Items()
	if items == nil {
		items = []T{}
	}

	return PageResponse[T]{
		Data:     items,
		Total:    page.Total(),
		PageSize: page.PerPage(),
		Current:  page.CurrentPage(),
	}, nil
}

func EscapeLike(value string) string {
	r := strings.NewReplacer(`\`, `\\`, `%`, `\%`, `_`, `\_`)
	return r.Replace(value)
}
