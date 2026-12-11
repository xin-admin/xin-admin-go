import SiteConfigController from './SiteConfigController'
import DictController from './DictController'
import SysFileController from './SysFileController'
import Auth from './Auth'
import MemberController from './MemberController'
import ProfileController from './ProfileController'
import AdminUserController from './AdminUserController'
import DeptController from './DeptController'
import RoleController from './RoleController'
import DictItemController from './DictItemController'
import FileGroupController from './FileGroupController'
import SiteConfigGroupController from './SiteConfigGroupController'
import SiteConfigItemController from './SiteConfigItemController'
import NoticeController from './NoticeController'
const Admin = {
    SiteConfigController: Object.assign(SiteConfigController, SiteConfigController),
DictController: Object.assign(DictController, DictController),
SysFileController: Object.assign(SysFileController, SysFileController),
Auth: Object.assign(Auth, Auth),
MemberController: Object.assign(MemberController, MemberController),
ProfileController: Object.assign(ProfileController, ProfileController),
AdminUserController: Object.assign(AdminUserController, AdminUserController),
DeptController: Object.assign(DeptController, DeptController),
RoleController: Object.assign(RoleController, RoleController),
DictItemController: Object.assign(DictItemController, DictItemController),
FileGroupController: Object.assign(FileGroupController, FileGroupController),
SiteConfigGroupController: Object.assign(SiteConfigGroupController, SiteConfigGroupController),
SiteConfigItemController: Object.assign(SiteConfigItemController, SiteConfigItemController),
NoticeController: Object.assign(NoticeController, NoticeController),
}

export default Admin