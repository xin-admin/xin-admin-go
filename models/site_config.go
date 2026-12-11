package models

import (
	"time"

	"app/support/siteconfig"
)

type SiteConfigGroup struct {
	ID        int64     `json:"id"`
	Title     string    `json:"title"`
	Key       string    `json:"key"`
	Remark    *string   `json:"remark"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	Configs []SiteConfigItem `json:"-" model:"has_many,foreign_key=group_id"`
}

func (SiteConfigGroup) TableName() string {
	return "sys_site_config_group"
}

type SiteConfigItem struct {
	ID        int64     `json:"id"`
	Key       string    `json:"key"`
	Title     string    `json:"title"`
	Describe  *string   `json:"describe"`
	Values    *string   `json:"-" db:"values"`
	Type      string    `json:"type"`
	Options   *string   `json:"options"`
	Props     *string   `json:"props"`
	GroupID   int64     `json:"group_id"`
	Sort      int       `json:"sort"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

func (SiteConfigItem) TableName() string {
	return "sys_site_config_items"
}

type SiteConfigItemResponse struct {
	ID          int64     `json:"id"`
	Key         string    `json:"key"`
	Title       string    `json:"title"`
	Describe    *string   `json:"describe"`
	Values      any       `json:"values"`
	Type        string    `json:"type"`
	Options     *string   `json:"options"`
	Props       *string   `json:"props"`
	OptionsJSON string    `json:"options_json"`
	PropsJSON   string    `json:"props_json"`
	GroupID     int64     `json:"group_id"`
	Sort        int       `json:"sort"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

func (item SiteConfigItem) CastValue() any {
	if siteconfig.IsValid(item.Type) {
		return siteconfig.CastValue(siteconfig.Type(item.Type), item.Values)
	}
	if item.Values == nil {
		return nil
	}
	return *item.Values
}

func (item SiteConfigItem) ToResponse() SiteConfigItemResponse {
	return SiteConfigItemResponse{
		ID:          item.ID,
		Key:         item.Key,
		Title:       item.Title,
		Describe:    item.Describe,
		Values:      item.CastValue(),
		Type:        item.Type,
		Options:     item.Options,
		Props:       item.Props,
		OptionsJSON: siteconfig.ParseOptionsJSON(item.Options),
		PropsJSON:   siteconfig.ParsePropsJSON(item.Props),
		GroupID:     item.GroupID,
		Sort:        item.Sort,
		CreatedAt:   item.CreatedAt,
		UpdatedAt:   item.UpdatedAt,
	}
}

func SiteConfigItemsToResponses(items []SiteConfigItem) []SiteConfigItemResponse {
	res := make([]SiteConfigItemResponse, len(items))
	for i, item := range items {
		res[i] = item.ToResponse()
	}
	return res
}
