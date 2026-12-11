package adminperm

type Permission string

const (
	// 管理员管理
	UserQuery         Permission = "system.user.query"
	UserCreate        Permission = "system.user.create"
	UserUpdate        Permission = "system.user.update"
	UserDelete        Permission = "system.user.delete"
	UserResetPassword Permission = "system.user.resetPassword"
	UserRole          Permission = "system.user.role"
	UserDept          Permission = "system.user.dept"

	// 部门管理
	DeptQuery  Permission = "system.dept.query"
	DeptCreate Permission = "system.dept.create"
	DeptUpdate Permission = "system.dept.update"
	DeptDelete Permission = "system.dept.delete"
	DeptUsers  Permission = "system.dept.users"

	// 角色管理
	RoleQuery          Permission = "system.role.query"
	RoleCreate         Permission = "system.role.create"
	RoleUpdate         Permission = "system.role.update"
	RoleDelete         Permission = "system.role.delete"
	RoleUsers          Permission = "system.role.users"
	RoleStatus         Permission = "system.role.status"
	RolePermissionList Permission = "system.role.permissionList"
	RoleSetPermission  Permission = "system.role.setPermission"

	// 字典管理
	DictQuery      Permission = "system.dict.list.query"
	DictCreate     Permission = "system.dict.list.create"
	DictUpdate     Permission = "system.dict.list.update"
	DictDelete     Permission = "system.dict.list.delete"
	DictItemQuery  Permission = "system.dict.item.query"
	DictItemCreate Permission = "system.dict.item.create"
	DictItemUpdate Permission = "system.dict.item.update"
	DictItemDelete Permission = "system.dict.item.delete"

	// 文件管理
	FileGroupQuery   Permission = "system.file.group.query"
	FileGroupCreate  Permission = "system.file.group.create"
	FileGroupUpdate  Permission = "system.file.group.update"
	FileGroupDelete  Permission = "system.file.group.delete"
	FileQuery        Permission = "system.file.list.query"
	FileUpload       Permission = "system.file.list.upload"
	FileTrashed      Permission = "system.file.list.trashed"
	FileDelete       Permission = "system.file.list.delete"
	FileForceDelete  Permission = "system.file.list.force-delete"
	FileRestore      Permission = "system.file.list.restore"
	FileCopy         Permission = "system.file.list.copy"
	FileMove         Permission = "system.file.list.move"
	FileRename       Permission = "system.file.list.rename"
	FileCleanTrashed Permission = "system.file.list.clean-trashed"

	// 站点设置
	ConfigGroupQuery  Permission = "system.config.group.query"
	ConfigGroupCreate Permission = "system.config.group.create"
	ConfigGroupUpdate Permission = "system.config.group.update"
	ConfigGroupDelete Permission = "system.config.group.delete"
	ConfigItemQuery   Permission = "system.config.items.query"
	ConfigItemCreate  Permission = "system.config.items.create"
	ConfigItemUpdate  Permission = "system.config.items.update"
	ConfigItemDelete  Permission = "system.config.items.delete"
	ConfigItemSave    Permission = "system.config.items.save"
	ConfigItemRefresh Permission = "system.config.items.refresh"

	// 前台用户管理
	MemberQuery         Permission = "member.query"
	MemberCreate        Permission = "member.create"
	MemberUpdate        Permission = "member.update"
	MemberDelete        Permission = "member.delete"
	MemberResetPassword Permission = "member.resetPassword"

	// 通知公告
	NoticeQuery  Permission = "system.notice.query"
	NoticeCreate Permission = "system.notice.create"
	NoticeUpdate Permission = "system.notice.update"
	NoticeDelete Permission = "system.notice.delete"
)

type definition struct {
	key        Permission
	label      string
	groupKey   string
	groupLabel string
}

var allDefinitions = []definition{
	{UserQuery, "查询管理员", "group:system.user", "管理员管理"},
	{UserCreate, "新增管理员", "group:system.user", "管理员管理"},
	{UserUpdate, "编辑管理员", "group:system.user", "管理员管理"},
	{UserDelete, "删除管理员", "group:system.user", "管理员管理"},
	{UserResetPassword, "重置密码", "group:system.user", "管理员管理"},
	{UserRole, "查询角色选项", "group:system.user", "管理员管理"},
	{UserDept, "查询部门选项", "group:system.user", "管理员管理"},

	{DeptQuery, "查询部门", "group:system.dept", "部门管理"},
	{DeptCreate, "新增部门", "group:system.dept", "部门管理"},
	{DeptUpdate, "编辑部门", "group:system.dept", "部门管理"},
	{DeptDelete, "删除部门", "group:system.dept", "部门管理"},
	{DeptUsers, "查看部门成员", "group:system.dept", "部门管理"},

	{RoleQuery, "查询角色", "group:system.role", "角色管理"},
	{RoleCreate, "新增角色", "group:system.role", "角色管理"},
	{RoleUpdate, "编辑角色", "group:system.role", "角色管理"},
	{RoleDelete, "删除角色", "group:system.role", "角色管理"},
	{RoleUsers, "查看角色成员", "group:system.role", "角色管理"},
	{RoleStatus, "切换角色状态", "group:system.role", "角色管理"},
	{RolePermissionList, "查看权限树", "group:system.role", "角色管理"},
	{RoleSetPermission, "分配角色权限", "group:system.role", "角色管理"},

	{DictQuery, "查询字典", "group:system.dict", "字典管理"},
	{DictCreate, "新增字典", "group:system.dict", "字典管理"},
	{DictUpdate, "编辑字典", "group:system.dict", "字典管理"},
	{DictDelete, "删除字典", "group:system.dict", "字典管理"},
	{DictItemQuery, "查询字典项", "group:system.dict", "字典管理"},
	{DictItemCreate, "新增字典项", "group:system.dict", "字典管理"},
	{DictItemUpdate, "编辑字典项", "group:system.dict", "字典管理"},
	{DictItemDelete, "删除字典项", "group:system.dict", "字典管理"},

	{FileGroupQuery, "查询文件分组", "group:system.file", "文件管理"},
	{FileGroupCreate, "新增文件分组", "group:system.file", "文件管理"},
	{FileGroupUpdate, "编辑文件分组", "group:system.file", "文件管理"},
	{FileGroupDelete, "删除文件分组", "group:system.file", "文件管理"},
	{FileQuery, "查询文件", "group:system.file", "文件管理"},
	{FileUpload, "上传文件", "group:system.file", "文件管理"},
	{FileTrashed, "查看回收站", "group:system.file", "文件管理"},
	{FileDelete, "移入回收站", "group:system.file", "文件管理"},
	{FileForceDelete, "彻底删除文件", "group:system.file", "文件管理"},
	{FileRestore, "恢复文件", "group:system.file", "文件管理"},
	{FileCopy, "复制文件", "group:system.file", "文件管理"},
	{FileMove, "移动文件", "group:system.file", "文件管理"},
	{FileRename, "重命名文件", "group:system.file", "文件管理"},
	{FileCleanTrashed, "清空回收站", "group:system.file", "文件管理"},

	{ConfigGroupQuery, "查询配置分组", "group:system.config", "站点设置"},
	{ConfigGroupCreate, "新增配置分组", "group:system.config", "站点设置"},
	{ConfigGroupUpdate, "编辑配置分组", "group:system.config", "站点设置"},
	{ConfigGroupDelete, "删除配置分组", "group:system.config", "站点设置"},
	{ConfigItemQuery, "查询配置项", "group:system.config", "站点设置"},
	{ConfigItemCreate, "新增配置项", "group:system.config", "站点设置"},
	{ConfigItemUpdate, "编辑配置项", "group:system.config", "站点设置"},
	{ConfigItemDelete, "删除配置项", "group:system.config", "站点设置"},
	{ConfigItemSave, "保存配置值", "group:system.config", "站点设置"},
	{ConfigItemRefresh, "刷新配置缓存", "group:system.config", "站点设置"},

	{MemberQuery, "查询前台用户", "group:member", "前台用户管理"},
	{MemberCreate, "新增前台用户", "group:member", "前台用户管理"},
	{MemberUpdate, "编辑前台用户", "group:member", "前台用户管理"},
	{MemberDelete, "删除前台用户", "group:member", "前台用户管理"},
	{MemberResetPassword, "重置前台用户密码", "group:member", "前台用户管理"},

	{NoticeQuery, "查询通知公告", "group:system.notice", "通知公告"},
	{NoticeCreate, "新增通知公告", "group:system.notice", "通知公告"},
	{NoticeUpdate, "编辑通知公告", "group:system.notice", "通知公告"},
	{NoticeDelete, "删除通知公告", "group:system.notice", "通知公告"},
}

var validSet = func() map[string]struct{} {
	set := make(map[string]struct{}, len(allDefinitions))
	for _, d := range allDefinitions {
		set[string(d.key)] = struct{}{}
	}
	return set
}()

type TreeNode struct {
	Key      string     `json:"key"`
	Title    string     `json:"title"`
	Children []TreeNode `json:"children,omitzero"`
}

func AllValues() []string {
	values := make([]string, len(allDefinitions))
	for i, d := range allDefinitions {
		values[i] = string(d.key)
	}
	return values
}

func IsValid(value string) bool {
	_, ok := validSet[value]
	return ok
}

func Tree() []TreeNode {
	var groups []TreeNode
	groupIdx := make(map[string]int)

	for _, d := range allDefinitions {
		idx, ok := groupIdx[d.groupKey]
		if !ok {
			idx = len(groups)
			groupIdx[d.groupKey] = idx
			groups = append(groups, TreeNode{
				Key:      d.groupKey,
				Title:    d.groupLabel,
				Children: []TreeNode{},
			})
		}

		groups[idx].Children = append(groups[idx].Children, TreeNode{
			Key:   string(d.key),
			Title: d.label,
		})
	}

	return groups
}
