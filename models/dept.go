package models

import (
	"time"

	"go.laravel.com/model"
)

type Dept struct {
	ID        int64      `json:"id"`
	ParentID  int64      `json:"parent_id"`
	Name      string     `json:"name"`
	Code      string     `json:"code"`
	Type      int        `json:"type"`
	Sort      int        `json:"sort"`
	Phone     *string    `json:"phone"`
	Email     *string    `json:"email"`
	Address   *string    `json:"address"`
	Remark    *string    `json:"remark"`
	Status    int        `json:"status"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
	DeletedAt *time.Time `json:"-"`

	Children []Dept `json:"children,omitzero" db:"-"`
}

func (Dept) TableName() string {
	return "admins_dept"
}

func ActiveDepts() *model.Builder[Dept] {
	return model.Query[Dept]().WhereNull("deleted_at")
}

func BuildDeptTree(items []Dept, parentID int64) []Dept {
	tree := make([]Dept, 0)
	for _, item := range items {
		if item.ParentID != parentID {
			continue
		}
		children := BuildDeptTree(items, item.ID)
		if len(children) > 0 {
			item.Children = children
		}
		tree = append(tree, item)
	}
	return tree
}
