package services

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/config"
)

type Services struct {
	LoginRecords *LoginRecordService
	SiteConfig   *SiteConfigService
	SysFiles     *SysFileService
}

func New(env *config.Env, app *laravel.App) Services {
	return Services{
		LoginRecords: &LoginRecordService{},
		SiteConfig:   &SiteConfigService{},
		SysFiles:     &SysFileService{},
	}
}

func From(ctx context.Context) *Services {
	return laravel.ServicesOf[*Services](ctx)
}
