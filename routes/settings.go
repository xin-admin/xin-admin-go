package routes

import (
	"go.laravel.com/auth"
	"go.laravel.com/middleware"
	"go.laravel.com/routing"
	"go.laravel.com/urls"
	"go.laravel.com/web"

	"app/handlers/settingsprofile"
	"app/handlers/settingssecurity"
)

func registerSettings(route *routing.Router) {
	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Redirect("/settings", "/settings/profile")

		route.Get("/settings/profile", settingsprofile.Edit).Name("profile.edit")
		route.Patch("/settings/profile", settingsprofile.Update).Name("profile.update")
	})

	route.Middleware(auth.Authenticate{}, auth.RequireVerifiedEmail{}).Group(func(route *routing.Router) {
		route.Delete("/settings/profile", settingsprofile.Destroy).Name("profile.destroy")

		route.Get("/settings/security", settingssecurity.Edit).Name("security.edit")
		route.Put("/settings/password", settingssecurity.Update).
			Middleware(middleware.ThrottlePerMinute(6).WithBucket("password-update")).
			Name("user-password.update")

		route.Inertia("/settings/appearance", "app/settings/appearance").Name("appearance.edit")
	})

	route.Get("/.well-known/passkey-endpoints", func(r *web.Request) *web.Response {
		url, err := urls.Route(r, "security.edit")
		if err != nil {
			url = "/settings/security"
		}
		return web.JSON(map[string]string{
			"enroll": url,
			"manage": url,
		})
	}).Name("well-known.passkeys")
}
