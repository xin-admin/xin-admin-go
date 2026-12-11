package feature_test

import (
	"encoding/json"
	"fmt"
	"net/http"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/webtest"

	"app/models"
	"app/support/adminperm"
	"app/tests"
)

func decodeJSON[T any](t *testing.T, res *webtest.Response) T {
	t.Helper()
	var dst T
	if err := json.Unmarshal([]byte(res.Body), &dst); err != nil {
		t.Fatalf("failed to decode JSON %q: %v", res.Body, err)
	}
	return dst
}

func TestAdminProfileAndOrganizationCRUD(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")
	loginAsAdmin(t, client, "admin@example.com", "password")

	// Profile info & update
	client.GetJSON("/admin/system/info").
		AssertOK().
		AssertJSONPath("data.info.username", "admin")

	client.PutJSON("/admin/system/update-info", map[string]any{
		"nickname": "超级管理员",
		"sex":      1,
		"bio":      "系统维护者",
		"mobile":   "13900001111",
		"email":    "admin@example.com",
	}).AssertOK().AssertJSONPath("data.nickname", "超级管理员")

	client.GetJSON("/admin/system/login-record").AssertOK()

	// Update password checks oldPassword
	client.PutJSON("/admin/system/update-password", map[string]any{
		"oldPassword": "wrongpass",
		"newPassword": "newpassword123",
		"rePassword":  "newpassword123",
	}).AssertStatus(http.StatusUnprocessableEntity)

	client.PutJSON("/admin/system/update-password", map[string]any{
		"oldPassword": "password",
		"newPassword": "newpassword123",
		"rePassword":  "newpassword123",
	}).AssertOK()

	// Dept tree, create, update, child-delete protection
	client.GetJSON("/admin/system/dept").AssertOK()

	hq, err := models.ActiveDepts().WhereEq("code", "A01").First(client.Context())
	if err != nil {
		t.Fatal(err)
	}

	// Cannot delete dept that has children
	client.DeleteJSON("/admin/system/dept", map[string]any{
		"ids": []int64{hq.ID},
	}).AssertStatus(http.StatusUnprocessableEntity)

	deptRes := client.PostJSON("/admin/system/dept", map[string]any{
		"parent_id": hq.ID,
		"name":      "测试部",
		"code":      "A01-QA",
		"type":      1,
		"sort":      10,
		"status":    0,
	}).AssertCreated()
	createdDept := decodeJSON[struct {
		Data models.Dept `json:"data"`
	}](t, deptRes)

	client.PutJSON(fmt.Sprintf("/admin/system/dept/%d", createdDept.Data.ID), map[string]any{
		"name":   "质量保障部",
		"code":   "A01-QA",
		"type":   1,
		"sort":   5,
		"status": 0,
	}).AssertOK().AssertJSONPath("data.name", "质量保障部")

	client.GetJSON(fmt.Sprintf("/admin/system/dept/users/%d", hq.ID)).AssertOK()

	client.DeleteJSON("/admin/system/dept", map[string]any{
		"ids": []int64{createdDept.Data.ID},
	}).AssertOK()

	// Role CRUD, permission tree, set permissions, super role protection
	client.GetJSON("/admin/system/role/permission-tree").AssertOK()

	client.PostJSON("/admin/system/role/set-permissions", map[string]any{
		"role_id":     1,
		"permissions": []string{string(adminperm.UserQuery)},
	}).AssertStatus(http.StatusUnprocessableEntity)

	roleRes := client.PostJSON("/admin/system/role", map[string]any{
		"name":        "审计员",
		"sort":        9,
		"description": "只读审计角色",
		"status":      1,
	}).AssertCreated()
	createdRole := decodeJSON[struct {
		Data models.Role `json:"data"`
	}](t, roleRes)

	client.PostJSON("/admin/system/role/set-permissions", map[string]any{
		"role_id":     createdRole.Data.ID,
		"permissions": []string{string(adminperm.UserQuery), string(adminperm.NoticeQuery)},
	}).AssertOK()

	client.PutJSON(fmt.Sprintf("/admin/system/role/status/%d", createdRole.Data.ID), nil).
		AssertOK().
		AssertJSONPath("data.status", 0)

	client.PutJSON(fmt.Sprintf("/admin/system/role/status/%d", createdRole.Data.ID), nil).
		AssertOK().
		AssertJSONPath("data.status", 1)

	// Admin Users CRUD + super admin delete protection
	client.DeleteJSON("/admin/system/user/1", nil).AssertStatus(http.StatusUnprocessableEntity)

	adminRes := client.PostJSON("/admin/system/user", map[string]any{
		"username":   "auditor1",
		"nickname":   "审计专员",
		"sex":        0,
		"mobile":     "13811112222",
		"email":      "auditor1@example.com",
		"dept_id":    hq.ID,
		"role_id":    []int64{createdRole.Data.ID},
		"status":     1,
		"password":   "secret123",
		"rePassword": "secret123",
	}).AssertCreated()
	createdAdmin := decodeJSON[struct {
		Data models.Admin `json:"data"`
	}](t, adminRes)

	// Cannot delete role while assigned to an admin
	client.DeleteJSON(fmt.Sprintf("/admin/system/role/%d", createdRole.Data.ID), nil).
		AssertStatus(http.StatusUnprocessableEntity)

	client.PutJSON("/admin/system/user/reset-password", map[string]any{
		"id":         createdAdmin.Data.ID,
		"password":   "reset1234",
		"rePassword": "reset1234",
	}).AssertOK()

	client.GetJSON("/admin/system/user/role").AssertOK()
	client.GetJSON("/admin/system/user/dept").AssertOK()
	client.GetJSON(fmt.Sprintf("/admin/system/role/users/%d", createdRole.Data.ID)).AssertOK()

	// Delete created admin, then delete role
	client.DeleteJSON(fmt.Sprintf("/admin/system/user/%d", createdAdmin.Data.ID), nil).AssertOK()
	client.DeleteJSON(fmt.Sprintf("/admin/system/role/%d", createdRole.Data.ID), nil).AssertOK()

	client.AssertDatabaseMissing("admins_role", db.Values{"id": createdRole.Data.ID})

	// Confirm soft deleted admin is excluded from ActiveAdmins
	exists, err := models.ActiveAdmins().WhereEq("id", createdAdmin.Data.ID).Exists(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if exists {
		t.Fatal("expected soft-deleted admin to be excluded from active query")
	}
}
