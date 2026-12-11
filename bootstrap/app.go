package bootstrap

import (
	"cmp"

	laravel "go.laravel.com"
	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/db"
	"go.laravel.com/db/mysql"
	"go.laravel.com/db/sqlite"
	"go.laravel.com/inertia"
	"go.laravel.com/middleware"
	"go.laravel.com/web"

	"app/adminauth"
	"app/commands"
	"app/database/migrations"
	"app/database/schema"
	"app/database/seeders"
	"app/jobs"
	"app/listeners"
	"app/models"
	"app/resources"
	"app/routes"
	"app/services"
)

func Options() laravel.Options {
	return laravel.Options{
		Routes: laravel.Routes{
			Web:      routes.Web,
			API:      routes.API,
			Channels: routes.Channels,
			Health:   "/up",
		},
		Middleware: func(m *laravel.Middleware, cfg *config.Config) {
			m.Replace(middleware.EncryptCookies{
				Except: []string{"appearance", "sidebar_state"},
			})

			m.Web.Append(auth.Session[models.User]{})
			m.Web.Append(adminauth.Load{})

			m.Web.Append(inertia.Middleware{
				Share:     share,
				ErrorPage: "Error",
			})
			m.Web.Append(appearanceMiddleware{})
		},
		Views: resources.Views,

		Drivers:    []db.Driver{mysql.Driver, sqlite.Driver},
		Migrations: migrations.All,
		Schema:     schema.Dumps,
		Seeders:    seeders.All,

		Commands:  commands.All,
		Schedule:  commands.Schedule,
		Listeners: listeners.All,
		Jobs:      jobs.All,

		Services: laravel.BuildServices(services.New),
	}
}

type appearanceMiddleware struct{}

func (appearanceMiddleware) Handle(r *web.Request, next web.Next) *web.Response {
	appearance := cmp.Or(r.CookieValue("appearance"), "system")
	inertia.ViewData(r, "appearance", appearance)
	return next(r)
}

func share(r *web.Request) (inertia.Props, error) {
	admin := adminauth.Current(r)
	adminAccess := []string{}
	if admin != nil {
		if err := admin.PopulateComputed(r); err != nil {
			return nil, err
		}
		access, err := admin.Access(r)
		if err != nil {
			return nil, err
		}
		adminAccess = access
	}

	sidebarState := r.CookieValue("sidebar_state")
	sidebarOpen := sidebarState == "" || sidebarState == "true"

	return inertia.Props{
		"name":   config.From(r).App.Name,
		"status": r.Session().Get("status"),
		"auth": map[string]any{
			"user":        models.CurrentUser(r),
			"admin":       admin,
			"adminAccess": adminAccess,
		},
		"sidebarOpen": sidebarOpen,
	}, nil
}
