package routes

import (
	"go.laravel.com/routing"

	"app/adminauth"
	"app/handlers/admindepts"
	"app/handlers/admindictitems"
	"app/handlers/admindicts"
	"app/handlers/adminfilegroups"
	"app/handlers/adminfiles"
	"app/handlers/adminmembers"
	"app/handlers/adminnotices"
	"app/handlers/adminprofile"
	"app/handlers/adminroles"
	"app/handlers/adminsessions"
	"app/handlers/adminsiteconfig"
	"app/handlers/adminusers"
	"app/support/adminperm"
)

func registerAdmin(route *routing.Router) {
	route.Prefix("/admin").Name("admin.").Group(func(route *routing.Router) {
		// Public Admin Endpoints
		route.Get("/site-config", adminsiteconfig.Index).Name("site-config")
		route.Get("/system/dict/list/all", admindicts.All).Name("system.dict.all")
		route.Get("/system/file/list/download/{file}", adminfiles.Download).
			Where("file", routing.Number).
			Name("system.file.download")

		// Admin Guest Routes
		route.Middleware(adminauth.Guest{}).Group(func(route *routing.Router) {
			route.Get("/login", adminsessions.Create).Name("login")
			route.Post("/login", adminsessions.Store).Name("login.store")
		})

		// Authenticated Admin Routes
		route.Middleware(adminauth.Authenticate{}).Group(func(route *routing.Router) {
			route.Inertia("/dashboard", "admin/dashboard").Name("dashboard")
			route.Inertia("/profile", "admin/profile").Name("profile")
			route.Inertia("/demo/components", "admin/demo/components").Name("demo.components")
			route.Inertia("/members", "admin/member/index").
				Middleware(adminauth.Permission(adminperm.MemberQuery)).
				Name("members")
			route.Inertia("/users", "admin/system/user").
				Middleware(adminauth.Permission(adminperm.UserQuery)).
				Name("users")
			route.Inertia("/depts", "admin/system/dept").
				Middleware(adminauth.Permission(adminperm.DeptQuery)).
				Name("depts")
			route.Inertia("/roles", "admin/system/role").
				Middleware(adminauth.Permission(adminperm.RoleQuery)).
				Name("roles")
			route.Inertia("/dicts", "admin/system/dict").
				Middleware(adminauth.Permission(adminperm.DictQuery)).
				Name("dicts")
			route.Inertia("/files", "admin/system/file").
				Middleware(adminauth.Permission(adminperm.FileQuery)).
				Name("files")
			route.Inertia("/configs", "admin/system/config").
				Middleware(adminauth.Permission(adminperm.ConfigGroupQuery)).
				Name("configs")
			route.Inertia("/notices", "admin/system/notice").
				Middleware(adminauth.Permission(adminperm.NoticeQuery)).
				Name("notices")
			route.Post("/logout", adminsessions.Destroy).Name("logout")

			// 前台用户管理
			route.Prefix("/member").Name("member.").Group(func(route *routing.Router) {
				route.Get("", adminmembers.Index).
					Middleware(adminauth.Permission(adminperm.MemberQuery)).
					Name("index")
				route.Post("", adminmembers.Store).
					Middleware(adminauth.Permission(adminperm.MemberCreate)).
					Name("store")
				route.Put("/reset-password", adminmembers.ResetPassword).
					Middleware(adminauth.Permission(adminperm.MemberResetPassword)).
					Name("reset-password")
				route.Put("/{user}/disable-two-factor", adminmembers.DisableTwoFactor).
					Where("user", routing.Number).
					Middleware(adminauth.Permission(adminperm.MemberUpdate)).
					Name("disable-two-factor")
				route.Put("/{user}", adminmembers.Update).
					Where("user", routing.Number).
					Middleware(adminauth.Permission(adminperm.MemberUpdate)).
					Name("update")
				route.Delete("/{user}", adminmembers.Destroy).
					Where("user", routing.Number).
					Middleware(adminauth.Permission(adminperm.MemberDelete)).
					Name("destroy")
			})

			// 系统管理
			route.Prefix("/system").Name("system.").Group(func(route *routing.Router) {
				// 个人中心
				route.Get("/info", adminprofile.Info).Name("info")
				route.Put("/update-info", adminprofile.UpdateInfo).Name("update-info")
				route.Put("/update-password", adminprofile.UpdatePassword).Name("update-password")
				route.Post("/upload-avatar", adminprofile.UploadAvatar).Name("upload-avatar")
				route.Get("/login-record", adminprofile.LoginRecords).Name("login-record")

				// 管理员管理
				route.Prefix("/user").Name("user.").Group(func(route *routing.Router) {
					route.Get("", adminusers.Index).
						Middleware(adminauth.Permission(adminperm.UserQuery)).
						Name("index")
					route.Post("", adminusers.Store).
						Middleware(adminauth.Permission(adminperm.UserCreate)).
						Name("store")
					route.Put("/reset-password", adminusers.ResetPassword).
						Middleware(adminauth.Permission(adminperm.UserResetPassword)).
						Name("reset-password")
					route.Get("/role", adminusers.Roles).
						Middleware(adminauth.Permission(adminperm.UserRole)).
						Name("roles")
					route.Get("/dept", adminusers.Depts).
						Middleware(adminauth.Permission(adminperm.UserDept)).
						Name("depts")
					route.Put("/{admin}", adminusers.Update).
						Where("admin", routing.Number).
						Middleware(adminauth.Permission(adminperm.UserUpdate)).
						Name("update")
					route.Delete("/{admin}", adminusers.Destroy).
						Where("admin", routing.Number).
						Middleware(adminauth.Permission(adminperm.UserDelete)).
						Name("destroy")
				})

				// 部门管理
				route.Prefix("/dept").Name("dept.").Group(func(route *routing.Router) {
					route.Get("", admindepts.Index).
						Middleware(adminauth.Permission(adminperm.DeptQuery)).
						Name("index")
					route.Post("", admindepts.Store).
						Middleware(adminauth.Permission(adminperm.DeptCreate)).
						Name("store")
					route.Delete("", admindepts.Destroy).
						Middleware(adminauth.Permission(adminperm.DeptDelete)).
						Name("destroy")
					route.Get("/users/{dept}", admindepts.Users).
						Where("dept", routing.Number).
						Middleware(adminauth.Permission(adminperm.DeptUsers)).
						Name("users")
					route.Put("/{dept}", admindepts.Update).
						Where("dept", routing.Number).
						Middleware(adminauth.Permission(adminperm.DeptUpdate)).
						Name("update")
				})

				// 角色管理
				route.Prefix("/role").Name("role.").Group(func(route *routing.Router) {
					route.Get("", adminroles.Index).
						Middleware(adminauth.Permission(adminperm.RoleQuery)).
						Name("index")
					route.Post("", adminroles.Store).
						Middleware(adminauth.Permission(adminperm.RoleCreate)).
						Name("store")
					route.Get("/permission-tree", adminroles.PermissionTree).
						Middleware(adminauth.Permission(adminperm.RolePermissionList)).
						Name("permission-tree")
					route.Post("/set-permissions", adminroles.SetPermissions).
						Middleware(adminauth.Permission(adminperm.RoleSetPermission)).
						Name("set-permissions")
					route.Get("/users/{role}", adminroles.Users).
						Where("role", routing.Number).
						Middleware(adminauth.Permission(adminperm.RoleUsers)).
						Name("users")
					route.Put("/status/{role}", adminroles.ToggleStatus).
						Where("role", routing.Number).
						Middleware(adminauth.Permission(adminperm.RoleStatus)).
						Name("toggle-status")
					route.Put("/{role}", adminroles.Update).
						Where("role", routing.Number).
						Middleware(adminauth.Permission(adminperm.RoleUpdate)).
						Name("update")
					route.Delete("/{role}", adminroles.Destroy).
						Where("role", routing.Number).
						Middleware(adminauth.Permission(adminperm.RoleDelete)).
						Name("destroy")
				})

				// 字典管理
				route.Prefix("/dict").Name("dict.").Group(func(route *routing.Router) {
					route.Prefix("/list").Name("list.").Group(func(route *routing.Router) {
						route.Get("", admindicts.Index).
							Middleware(adminauth.Permission(adminperm.DictQuery)).
							Name("index")
						route.Post("", admindicts.Store).
							Middleware(adminauth.Permission(adminperm.DictCreate)).
							Name("store")
						route.Put("/{dict}", admindicts.Update).
							Where("dict", routing.Number).
							Middleware(adminauth.Permission(adminperm.DictUpdate)).
							Name("update")
						route.Delete("/{dict}", admindicts.Destroy).
							Where("dict", routing.Number).
							Middleware(adminauth.Permission(adminperm.DictDelete)).
							Name("destroy")
					})

					route.Prefix("/item").Name("item.").Group(func(route *routing.Router) {
						route.Get("", admindictitems.Index).
							Middleware(adminauth.Permission(adminperm.DictItemQuery)).
							Name("index")
						route.Post("", admindictitems.Store).
							Middleware(adminauth.Permission(adminperm.DictItemCreate)).
							Name("store")
						route.Put("/{item}", admindictitems.Update).
							Where("item", routing.Number).
							Middleware(adminauth.Permission(adminperm.DictItemUpdate)).
							Name("update")
						route.Delete("/{item}", admindictitems.Destroy).
							Where("item", routing.Number).
							Middleware(adminauth.Permission(adminperm.DictItemDelete)).
							Name("destroy")
					})
				})

				// 文件管理
				route.Prefix("/file").Name("file.").Group(func(route *routing.Router) {
					route.Prefix("/group").Name("group.").Group(func(route *routing.Router) {
						route.Get("", adminfilegroups.Index).
							Middleware(adminauth.Permission(adminperm.FileGroupQuery)).
							Name("index")
						route.Post("", adminfilegroups.Store).
							Middleware(adminauth.Permission(adminperm.FileGroupCreate)).
							Name("store")
						route.Put("/{group}", adminfilegroups.Update).
							Where("group", routing.Number).
							Middleware(adminauth.Permission(adminperm.FileGroupUpdate)).
							Name("update")
						route.Delete("/{group}", adminfilegroups.Destroy).
							Where("group", routing.Number).
							Middleware(adminauth.Permission(adminperm.FileGroupDelete)).
							Name("destroy")
					})

					route.Prefix("/list").Name("list.").Group(func(route *routing.Router) {
						route.Get("", adminfiles.Index).
							Middleware(adminauth.Permission(adminperm.FileQuery)).
							Name("index")
						route.Post("/upload", adminfiles.Upload).
							Middleware(adminauth.Permission(adminperm.FileUpload)).
							Name("upload")
						route.Get("/trashed", adminfiles.Trashed).
							Middleware(adminauth.Permission(adminperm.FileTrashed)).
							Name("trashed")
						route.Delete("/batch/delete", adminfiles.BatchDestroy).
							Middleware(adminauth.Permission(adminperm.FileDelete)).
							Name("batch-destroy")
						route.Delete("/batch/force-delete", adminfiles.BatchForceDestroy).
							Middleware(adminauth.Permission(adminperm.FileForceDelete)).
							Name("batch-force-destroy")
						route.Post("/batch/restore", adminfiles.BatchRestore).
							Middleware(adminauth.Permission(adminperm.FileRestore)).
							Name("batch-restore")
						route.Delete("/clean/trashed", adminfiles.CleanTrashed).
							Middleware(adminauth.Permission(adminperm.FileCleanTrashed)).
							Name("clean-trashed")
						route.Post("/copy", adminfiles.Copy).
							Middleware(adminauth.Permission(adminperm.FileCopy)).
							Name("copy")
						route.Post("/move", adminfiles.Move).
							Middleware(adminauth.Permission(adminperm.FileMove)).
							Name("move")
						route.Delete("/force-delete/{file}", adminfiles.ForceDestroy).
							Where("file", routing.Number).
							Middleware(adminauth.Permission(adminperm.FileForceDelete)).
							Name("force-destroy")
						route.Post("/restore/{file}", adminfiles.Restore).
							Where("file", routing.Number).
							Middleware(adminauth.Permission(adminperm.FileRestore)).
							Name("restore")
						route.Put("/rename/{file}", adminfiles.Rename).
							Where("file", routing.Number).
							Middleware(adminauth.Permission(adminperm.FileRename)).
							Name("rename")
						route.Delete("/{file}", adminfiles.Destroy).
							Where("file", routing.Number).
							Middleware(adminauth.Permission(adminperm.FileDelete)).
							Name("destroy")
					})
				})

				// 站点配置管理
				route.Prefix("/config").Name("config.").Group(func(route *routing.Router) {
					route.Prefix("/group").Name("group.").Group(func(route *routing.Router) {
						route.Get("", adminsiteconfig.GroupsIndex).
							Middleware(adminauth.Permission(adminperm.ConfigGroupQuery)).
							Name("index")
						route.Post("", adminsiteconfig.GroupsStore).
							Middleware(adminauth.Permission(adminperm.ConfigGroupCreate)).
							Name("store")
						route.Put("/{group}", adminsiteconfig.GroupsUpdate).
							Where("group", routing.Number).
							Middleware(adminauth.Permission(adminperm.ConfigGroupUpdate)).
							Name("update")
						route.Delete("/{group}", adminsiteconfig.GroupsDestroy).
							Where("group", routing.Number).
							Middleware(adminauth.Permission(adminperm.ConfigGroupDelete)).
							Name("destroy")
					})

					route.Prefix("/items").Name("items.").Group(func(route *routing.Router) {
						route.Get("", adminsiteconfig.ItemsIndex).
							Middleware(adminauth.Permission(adminperm.ConfigItemQuery)).
							Name("index")
						route.Post("", adminsiteconfig.ItemsStore).
							Middleware(adminauth.Permission(adminperm.ConfigItemCreate)).
							Name("store")
						route.Put("/save", adminsiteconfig.ItemsSave).
							Middleware(adminauth.Permission(adminperm.ConfigItemSave)).
							Name("save")
						route.Post("/refresh-cache", adminsiteconfig.ItemsRefreshCache).
							Middleware(adminauth.Permission(adminperm.ConfigItemRefresh)).
							Name("refresh-cache")
						route.Put("/{item}", adminsiteconfig.ItemsUpdate).
							Where("item", routing.Number).
							Middleware(adminauth.Permission(adminperm.ConfigItemUpdate)).
							Name("update")
						route.Delete("/{item}", adminsiteconfig.ItemsDestroy).
							Where("item", routing.Number).
							Middleware(adminauth.Permission(adminperm.ConfigItemDelete)).
							Name("destroy")
					})
				})

				// 通知公告管理
				route.Prefix("/notice").Name("notice.").Group(func(route *routing.Router) {
					route.Get("/latest", adminnotices.Latest).Name("latest")
					route.Get("", adminnotices.Index).
						Middleware(adminauth.Permission(adminperm.NoticeQuery)).
						Name("index")
					route.Post("", adminnotices.Store).
						Middleware(adminauth.Permission(adminperm.NoticeCreate)).
						Name("store")
					route.Delete("/batch", adminnotices.BatchDestroy).
						Middleware(adminauth.Permission(adminperm.NoticeDelete)).
						Name("batch-destroy")
					route.Get("/{notice}", adminnotices.Show).
						Where("notice", routing.Number).
						Middleware(adminauth.Permission(adminperm.NoticeQuery)).
						Name("show")
					route.Put("/{notice}", adminnotices.Update).
						Where("notice", routing.Number).
						Middleware(adminauth.Permission(adminperm.NoticeUpdate)).
						Name("update")
					route.Delete("/{notice}", adminnotices.Destroy).
						Where("notice", routing.Number).
						Middleware(adminauth.Permission(adminperm.NoticeDelete)).
						Name("destroy")
				})
			})
		})
	})
}
