package models

import (
	"context"
	"time"

	"go.laravel.com/model"
)

type Dict struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Code      string    `json:"code"`
	Describe  *string   `json:"describe"`
	Status    int       `json:"status"`
	Sort      int       `json:"sort"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	DictItems []DictItem `json:"dict_items,omitzero" model:"has_many,foreign_key=dict_id"`
}

func (Dict) TableName() string {
	return "sys_dict"
}

type DictItem struct {
	ID        int64     `json:"id"`
	DictID    int64     `json:"dict_id"`
	Label     string    `json:"label"`
	Value     string    `json:"value"`
	Color     string    `json:"color"`
	Status    int       `json:"status"`
	Sort      int       `json:"sort"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

func (DictItem) TableName() string {
	return "sys_dict_item"
}

func ActiveDictsWithItems(ctx context.Context) ([]Dict, error) {
	return model.Query[Dict]().
		WhereEq("status", 0).
		OrderBy("sort").
		OrderBy("id").
		WithQuery("dict_items", func(q *model.Builder[DictItem]) *model.Builder[DictItem] {
			return q.WhereEq("status", 0).OrderBy("sort").OrderBy("id")
		}).
		Get(ctx)
}
