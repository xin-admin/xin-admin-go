package services

import (
	"context"
	"encoding/json"
	"fmt"
	"strconv"
	"time"

	"go.laravel.com/cache"
	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

const (
	siteConfigCacheKey = "site_config"
	siteConfigCacheTTL = 30 * 24 * time.Hour
)

type SiteConfigService struct{}

type SiteConfigSaveItem struct {
	ID    int64 `json:"id"`
	Value any   `json:"value"`
}

func (s *SiteConfigService) Refresh(ctx context.Context) (map[string]map[string]any, error) {
	groups, err := model.Query[models.SiteConfigGroup]().With("configs").Get(ctx)
	if err != nil {
		return nil, err
	}

	result := make(map[string]map[string]any, len(groups))
	for _, g := range groups {
		items := make(map[string]any, len(g.Configs))
		for _, item := range g.Configs {
			items[item.Key] = item.CastValue()
		}
		result[g.Key] = items
	}

	if err := cache.Put(ctx, siteConfigCacheKey, result, siteConfigCacheTTL); err != nil {
		return nil, err
	}

	return result, nil
}

func (s *SiteConfigService) All(ctx context.Context) (map[string]map[string]any, error) {
	cached, ok, err := cache.Get[map[string]map[string]any](ctx, siteConfigCacheKey)
	if err == nil && ok && len(cached) > 0 {
		return cached, nil
	}

	return s.Refresh(ctx)
}

func (s *SiteConfigService) Group(ctx context.Context, groupKey string) (map[string]any, error) {
	all, err := s.All(ctx)
	if err != nil {
		return nil, err
	}

	group, ok := all[groupKey]
	if !ok || group == nil {
		return map[string]any{}, nil
	}
	return group, nil
}

func (s *SiteConfigService) BatchSave(ctx context.Context, configs []SiteConfigSaveItem) ([]string, error) {
	ids := make([]int64, 0, len(configs))
	seen := make(map[int64]struct{}, len(configs))
	for _, c := range configs {
		if _, ok := seen[c.ID]; !ok {
			seen[c.ID] = struct{}{}
			ids = append(ids, c.ID)
		}
	}

	existing, err := model.Query[models.SiteConfigItem]().WhereIn("id", ids).Get(ctx)
	if err != nil {
		return nil, err
	}

	byID := make(map[int64]models.SiteConfigItem, len(existing))
	for _, item := range existing {
		byID[item.ID] = item
	}

	var errs []string
	for _, c := range configs {
		if _, ok := byID[c.ID]; !ok {
			errs = append(errs, fmt.Sprintf("配置项 #%d 不存在", c.ID))
		}
	}
	if len(errs) > 0 {
		return errs, nil
	}

	err = db.Transaction(ctx, func(tx context.Context) error {
		for _, c := range configs {
			item := byID[c.ID]
			stored := formatStoredConfigValue(c.Value)
			if err := model.Update(tx, &item, db.Values{"values": stored}); err != nil {
				return err
			}
		}
		return nil
	})
	if err != nil {
		return nil, err
	}

	if _, err := s.Refresh(ctx); err != nil {
		return nil, err
	}

	return nil, nil
}

func formatStoredConfigValue(raw any) string {
	if raw == nil {
		return ""
	}
	switch v := raw.(type) {
	case bool:
		if v {
			return "1"
		}
		return "0"
	case string:
		return v
	case float64:
		if v == float64(int64(v)) {
			return strconv.FormatInt(int64(v), 10)
		}
		return strconv.FormatFloat(v, 'f', -1, 64)
	case int:
		return strconv.Itoa(v)
	case int64:
		return strconv.FormatInt(v, 10)
	default:
		encoded, err := json.Marshal(v)
		if err != nil {
			return fmt.Sprint(v)
		}
		return string(encoded)
	}
}
