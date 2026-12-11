package routes

import (
	"strconv"

	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/adminauth"
	"app/models"
)

func Channels(channel *routing.Channels) {
	channel.Private("App.Models.User.{id}", func(r *web.Request, user *models.User) (bool, error) {
		return strconv.FormatInt(user.ID, 10) == r.PathValue("id"), nil
	})

	channel.PrivateRequest("admin.notices", func(r *web.Request) (bool, error) {
		admin := adminauth.Current(r)
		return admin != nil && admin.Status == 1, nil
	})
}
