package seeders

import (
	"context"
	"errors"

	laravel "go.laravel.com"
	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database, WithoutEvents: true},
	{Name: "admin_system", Run: adminSystem, WithoutEvents: true},
	{Name: "system_data", Run: systemData, WithoutEvents: true},
}

func database(ctx context.Context) error {
	_, err := model.Query[models.User]().WhereEq("email", "test@example.com").First(ctx)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); !ok {
			return err
		}

		passwordHash, err := hash.Make(ctx, "password")
		if err != nil {
			return err
		}

		now := date.Now(ctx)
		user := models.User{
			Name:            "Test User",
			Email:           "test@example.com",
			EmailVerifiedAt: &now,
			Password:        passwordHash,
		}
		if err := model.Create(ctx, &user); err != nil {
			return err
		}
	}

	if err := laravel.CallSeeder(ctx, "admin_system"); err != nil {
		return err
	}

	return laravel.CallSeeder(ctx, "system_data")
}
