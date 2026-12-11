package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/middleware"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/passwords"
	"app/handlers/registrations"
	"app/handlers/sessions"
	"app/handlers/verification"
	"app/handlers/welcome"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show).Name("home")

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/login", sessions.Create).Name("login")
		route.Post("/login", sessions.Store).Name("login.store")

		route.Get("/register", registrations.Create).Name("register")
		route.Post("/register", registrations.Store).Name("register.store")

		route.Get("/forgot-password", passwords.ShowForgot).Name("password.request")
		route.Post("/forgot-password", passwords.SendResetLink).Name("password.email")

		route.Get("/reset-password/{token}", passwords.ShowReset).Name("password.reset")
		route.Post("/reset-password", passwords.Reset).Name("password.update")
	})

	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Post("/logout", sessions.Destroy).Name("logout")

		route.Get("/email/verify", verification.Notice).Name("verification.notice")
		route.Post("/email/verification-notification", verification.Resend).
			Middleware(middleware.ThrottlePerMinute(6).WithBucket("verification-resend")).
			Name("verification.send")
		route.Get("/email/verify/{id}/{hash}", verification.Verify).
			Middleware(middleware.ThrottlePerMinute(6).WithBucket("verification-verify")).
			Name("verification.verify")

		route.Get("/user/confirm-password", passwords.ShowConfirm).Name("password.confirm")
		route.Post("/user/confirm-password", passwords.Confirm).Name("password.confirm.store")
	})

	route.Middleware(auth.Authenticate{}, auth.RequireVerifiedEmail{}).Group(func(route *routing.Router) {
		route.Inertia("/dashboard", "app/dashboard").Name("dashboard")
	})

	registerSettings(route)
	registerAdmin(route)

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
