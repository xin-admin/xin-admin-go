package feature_test

import (
	"fmt"
	"net/http"
	"net/url"
	"testing"

	"go.laravel.com/broadcast"
	"go.laravel.com/broadcasttest"
	"go.laravel.com/db"
	"go.laravel.com/laraveltest"
	"go.laravel.com/model"
	"go.laravel.com/webtest"

	"app/events"
	"app/models"
	"app/tests"
)

func TestMemberManagementCRUD(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")
	loginAsAdmin(t, client, "admin@example.com", "password")

	res := client.PostJSON("/admin/member", map[string]any{
		"name":           "Alice Member",
		"email":          "alice@example.com",
		"password":       "password123",
		"rePassword":     "password123",
		"email_verified": true,
	}).AssertCreated()
	created := decodeJSON[struct {
		Data models.User `json:"data"`
	}](t, res)

	client.GetJSON("/admin/member?email_verified=1&keywordSearch=Alice").
		AssertOK().
		AssertJSONPath("total", 1)

	client.PutJSON(fmt.Sprintf("/admin/member/%d", created.Data.ID), map[string]any{
		"name":           "Alice Updated",
		"email":          "alice@example.com",
		"email_verified": false,
	}).AssertOK().AssertJSONPath("data.name", "Alice Updated")

	client.PutJSON("/admin/member/reset-password", map[string]any{
		"id":         created.Data.ID,
		"password":   "newpass1234",
		"rePassword": "newpass1234",
	}).AssertOK()

	client.PutJSON(fmt.Sprintf("/admin/member/%d/disable-two-factor", created.Data.ID), nil).AssertOK()

	client.DeleteJSON(fmt.Sprintf("/admin/member/%d", created.Data.ID), nil).AssertOK()
	client.AssertDatabaseMissing("users", db.Values{"id": created.Data.ID})
}

func TestDictManagementCRUD(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")
	loginAsAdmin(t, client, "admin@example.com", "password")

	// Public endpoint returns active dicts with items
	client.GetJSON("/admin/system/dict/list/all").AssertOK()

	dictRes := client.PostJSON("/admin/system/dict/list", map[string]any{
		"name":     "订单状态",
		"code":     "order_status",
		"describe": "测试字典",
		"status":   0,
		"sort":     1,
	}).AssertCreated()
	createdDict := decodeJSON[struct {
		Data models.Dict `json:"data"`
	}](t, dictRes)

	itemRes := client.PostJSON("/admin/system/dict/item", map[string]any{
		"dict_id": createdDict.Data.ID,
		"label":   "待支付",
		"value":   "pending",
		"color":   "warning",
		"status":  0,
		"sort":    1,
	}).AssertCreated()
	createdItem := decodeJSON[struct {
		Data models.DictItem `json:"data"`
	}](t, itemRes)

	// Cannot delete dict with items
	client.DeleteJSON(fmt.Sprintf("/admin/system/dict/list/%d", createdDict.Data.ID), nil).
		AssertStatus(http.StatusUnprocessableEntity)

	client.GetJSON(fmt.Sprintf("/admin/system/dict/item?dict_id=%d", createdDict.Data.ID)).
		AssertOK().
		AssertJSONPath("total", 1)

	client.DeleteJSON(fmt.Sprintf("/admin/system/dict/item/%d", createdItem.Data.ID), nil).AssertOK()
	client.DeleteJSON(fmt.Sprintf("/admin/system/dict/list/%d", createdDict.Data.ID), nil).AssertOK()
}

func TestFileManagementCRUDAndRecycleBin(t *testing.T) {
	client := tests.New(t, laraveltest.FakeDisk("public"))
	client.Seed("database")
	loginAsAdmin(t, client, "admin@example.com", "password")

	groupRes := client.PostJSON("/admin/system/file/group", map[string]any{
		"parent_id": 0,
		"name":      "合同附件",
		"sort":      10,
	}).AssertCreated()
	group := decodeJSON[struct {
		Data models.FileGroup `json:"data"`
	}](t, groupRes)

	client.GetJSON("/admin/system/file/group").AssertOK()

	uploadRes := client.WithHeader("Accept", "application/json").Upload(
		"/admin/system/file/list/upload",
		url.Values{"group_id": {fmt.Sprintf("%d", group.Data.ID)}},
		webtest.File{
			Field:   "file",
			Name:    "contract.txt",
			Content: []byte("hello xinadmin"),
		},
	).AssertCreated()
	uploaded := decodeJSON[struct {
		Data models.SysFile `json:"data"`
	}](t, uploadRes)

	// Cannot delete group while it contains files
	client.DeleteJSON(fmt.Sprintf("/admin/system/file/group/%d", group.Data.ID), nil).
		AssertStatus(http.StatusUnprocessableEntity)

	// Rename, move, copy, download
	client.PutJSON(fmt.Sprintf("/admin/system/file/list/rename/%d", uploaded.Data.ID), map[string]any{
		"name": "renamed.txt",
	}).AssertOK().AssertJSONPath("data.file_name", "renamed.txt")

	client.Get(fmt.Sprintf("/admin/system/file/list/download/%d", uploaded.Data.ID)).AssertOK()

	client.PostJSON("/admin/system/file/list/copy", map[string]any{
		"group_id": 0,
		"ids":      uploaded.Data.ID,
	}).AssertOK()

	client.PostJSON("/admin/system/file/list/move", map[string]any{
		"group_id": 0,
		"ids":      []int64{uploaded.Data.ID},
	}).AssertOK()

	// Soft delete -> trashed -> restore -> soft delete -> clean trashed
	client.DeleteJSON(fmt.Sprintf("/admin/system/file/list/%d", uploaded.Data.ID), nil).AssertOK()
	client.GetJSON("/admin/system/file/list/trashed").AssertOK().AssertJSONPath("total", 1)

	client.PostJSON(fmt.Sprintf("/admin/system/file/list/restore/%d", uploaded.Data.ID), nil).AssertOK()
	client.GetJSON("/admin/system/file/list/trashed").AssertOK().AssertJSONPath("total", 0)

	client.DeleteJSON(fmt.Sprintf("/admin/system/file/list/%d", uploaded.Data.ID), nil).AssertOK()
	client.DeleteJSON("/admin/system/file/list/clean/trashed", nil).AssertOK()
	client.GetJSON("/admin/system/file/list/trashed").AssertOK().AssertJSONPath("total", 0)

	// Now group is empty and can be deleted
	client.DeleteJSON(fmt.Sprintf("/admin/system/file/group/%d", group.Data.ID), nil).AssertOK()
}

func TestSiteConfigManagement(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")
	loginAsAdmin(t, client, "admin@example.com", "password")

	client.GetJSON("/admin/site-config").
		AssertOK().
		AssertJSONPath("data.title", "Xin Admin")

	groupRes := client.PostJSON("/admin/system/config/group", map[string]any{
		"key":    "seo",
		"title":  "SEO 设置",
		"remark": "搜索引擎配置",
	}).AssertCreated()
	group := decodeJSON[struct {
		Data models.SiteConfigGroup `json:"data"`
	}](t, groupRes)

	itemRes := client.PostJSON("/admin/system/config/items", map[string]any{
		"title":    "启用索引",
		"key":      "index_enabled",
		"group_id": group.Data.ID,
		"type":     "Switch",
		"values":   "1",
		"sort":     1,
	}).AssertCreated()
	item := decodeJSON[struct {
		Data models.SiteConfigItemResponse `json:"data"`
	}](t, itemRes)

	client.GetJSON(fmt.Sprintf("/admin/system/config/items?group_id=%d", group.Data.ID)).
		AssertOK().
		AssertJSONPath("data.0.values", true)

	client.PutJSON("/admin/system/config/items/save", map[string]any{
		"configs": []map[string]any{
			{"id": item.Data.ID, "value": false},
		},
	}).AssertOK()

	client.PostJSON("/admin/system/config/items/refresh-cache", nil).AssertOK()

	// Cannot delete non-empty group
	client.DeleteJSON(fmt.Sprintf("/admin/system/config/group/%d", group.Data.ID), nil).
		AssertStatus(http.StatusUnprocessableEntity)

	client.DeleteJSON(fmt.Sprintf("/admin/system/config/items/%d", item.Data.ID), nil).AssertOK()
	client.DeleteJSON(fmt.Sprintf("/admin/system/config/group/%d", group.Data.ID), nil).AssertOK()
}

func TestNoticeManagementAndBroadcast(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")
	broadcasts := broadcasttest.New(client)
	loginAsAdmin(t, client, "admin@example.com", "password")

	res := client.PostJSON("/admin/system/notice", map[string]any{
		"title":   "系统升级通知",
		"type":    1,
		"content": "今晚 23:00 进行版本升级。",
		"status":  0,
		"remark":  "重要",
	}).AssertCreated()
	created := decodeJSON[struct {
		Data models.Notice `json:"data"`
	}](t, res)

	broadcasts.AssertBroadcasted(func(e events.AdminNoticeChanged, b broadcasttest.Broadcast) bool {
		return e.Action == "created" &&
			len(b.Channels) == 1 &&
			b.Channels[0] == broadcast.Private("admin.notices")
	})

	client.GetJSON("/admin/system/notice/latest").AssertOK()
	client.GetJSON(fmt.Sprintf("/admin/system/notice/%d", created.Data.ID)).
		AssertOK().
		AssertJSONPath("data.title", "系统升级通知")

	client.PutJSON(fmt.Sprintf("/admin/system/notice/%d", created.Data.ID), map[string]any{
		"title":   "系统升级通知（已关闭）",
		"type":    1,
		"content": "已完成。",
		"status":  1,
	}).AssertOK()

	client.DeleteJSON(fmt.Sprintf("/admin/system/notice/%d", created.Data.ID), nil).AssertOK()

	exists, err := model.Query[models.Notice]().WhereEq("id", created.Data.ID).Exists(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if exists {
		t.Fatal("expected notice to be deleted")
	}
}
