package models

import (
	"context"
	"time"

	"go.laravel.com/model"
)

const (
	NoticeTypeNotice       = 1
	NoticeTypeAnnouncement = 2

	NoticeStatusNormal = 0
	NoticeStatusClosed = 1
)

type Notice struct {
	ID        int64     `json:"id"`
	Title     string    `json:"title"`
	Type      int       `json:"type"`
	Content   *string   `json:"content"`
	Status    int       `json:"status"`
	CreatorID *int64    `json:"creator_id"`
	Remark    *string   `json:"remark"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	CreatorName string `json:"creator_name" db:"-"`
	Creator     *Admin `json:"-" model:"belongs_to,foreign_key=creator_id"`
}

func (Notice) TableName() string {
	return "sys_notice"
}

func (n *Notice) PopulateCreatorName(ctx context.Context) error {
	if err := model.LoadMissing(ctx, n, "creator"); err != nil {
		return err
	}
	n.setCreatorName()
	return nil
}

func PopulateNoticesCreatorName(ctx context.Context, notices []Notice) error {
	if len(notices) == 0 {
		return nil
	}
	if err := model.LoadManyMissing(ctx, notices, "creator"); err != nil {
		return err
	}
	for i := range notices {
		notices[i].setCreatorName()
	}
	return nil
}

func (n *Notice) setCreatorName() {
	if n.Creator == nil {
		n.CreatorName = "系统"
		return
	}
	if n.Creator.Nickname != "" {
		n.CreatorName = n.Creator.Nickname
		return
	}
	if n.Creator.Username != "" {
		n.CreatorName = n.Creator.Username
		return
	}
	n.CreatorName = "系统"
}
