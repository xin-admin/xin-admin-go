package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "2026_11_26_161901_create_admins_table", Run: createAdminsTable},
	{Name: "2026_11_26_161902_create_admins_role_table", Run: createAdminsRoleTable},
	{Name: "2026_11_26_161903_create_admins_user_role_table", Run: createAdminsUserRoleTable},
	{Name: "2026_11_26_161904_create_admins_dept_table", Run: createAdminsDeptTable},
	{Name: "2026_11_26_161905_create_admins_role_permission_table", Run: createAdminsRolePermissionTable},
	{Name: "2026_11_26_161906_create_admins_login_record_table", Run: createAdminsLoginRecordTable},
	{Name: "2026_11_26_161907_create_sys_dict_table", Run: createSysDictTable},
	{Name: "2026_11_26_161908_create_sys_dict_item_table", Run: createSysDictItemTable},
	{Name: "2026_11_26_161909_create_sys_file_group_table", Run: createSysFileGroupTable},
	{Name: "2026_11_26_161910_create_sys_file_table", Run: createSysFileTable},
	{Name: "2026_11_26_161911_create_sys_site_config_group_table", Run: createSysSiteConfigGroupTable},
	{Name: "2026_11_26_161912_create_sys_site_config_items_table", Run: createSysSiteConfigItemsTable},
	{Name: "2026_12_07_013000_create_sys_notice_table", Run: createSysNoticeTable},
}
