package events

import (
	"go.laravel.com/broadcast"

	"app/models"
)

type AdminNoticeChanged struct {
	Action     string         `json:"action"`
	Notice     *models.Notice `json:"notice"`
	DeletedIDs []int64        `json:"deleted_ids"`
}

func (e AdminNoticeChanged) BroadcastOn() []broadcast.Channel {
	return []broadcast.Channel{
		broadcast.Private("admin.notices"),
	}
}

func (e AdminNoticeChanged) BroadcastAs() string {
	return "notice.changed"
}

func (e AdminNoticeChanged) BroadcastNow() bool {
	return true
}

func (e AdminNoticeChanged) BroadcastWith() any {
	deletedIDs := e.DeletedIDs
	if deletedIDs == nil {
		deletedIDs = []int64{}
	}
	return map[string]any{
		"action":      e.Action,
		"notice":      e.Notice,
		"deleted_ids": deletedIDs,
	}
}
