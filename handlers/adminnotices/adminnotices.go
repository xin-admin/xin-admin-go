package adminnotices

import (
	"log/slog"
	"net/http"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/event"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/adminauth"
	"app/events"
	"app/models"
	"app/support/tablequery"
)

type NoticeInput struct {
	Title   string  `json:"title"`
	Type    int     `json:"type"`
	Content *string `json:"content"`
	Status  int     `json:"status"`
	Remark  *string `json:"remark"`
}

func (f *NoticeInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(100)),
		rule.Field(&f.Type, rule.Required, rule.In(1, 2)),
		rule.Field(&f.Status, rule.Required, rule.In(0, 1)),
		rule.Field(&f.Remark, rule.Max(255)),
	)
}

type BatchDestroyInput struct {
	IDs []int64 `json:"ids"`
}

func (f *BatchDestroyInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.IDs, rule.Required, rule.Min(1), rule.Each(model.Exists[models.Notice]("id"))),
	)
}

func Index(r *web.Request) *web.Response {
	q := model.Query[models.Notice]()

	if creator := strings.TrimSpace(r.URL.Query().Get("creator")); creator != "" {
		pattern := "%" + tablequery.EscapeLike(creator) + "%"
		q = q.WhereHas("creator", func(sub *model.Builder[models.Admin]) *model.Builder[models.Admin] {
			return sub.WhereGroup(func(g *model.Builder[models.Admin]) *model.Builder[models.Admin] {
				return g.Where("nickname", "like", pattern).OrWhere("username", "like", pattern)
			})
		})
	}

	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields: map[string]string{
			"title":  "like",
			"type":   "=",
			"status": "=",
		},
		QuickSearchFields: []string{"title", "remark"},
		SortableColumns:   []string{"id", "type", "status", "created_at", "updated_at"},
	})
	if !hasSorter {
		q = q.OrderByDesc("id")
	}

	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	if err := models.PopulateNoticesCreatorName(r, page.Data); err != nil {
		return web.Fail(err)
	}

	return web.JSON(page)
}

func Latest(r *web.Request) *web.Response {
	notices, err := model.Query[models.Notice]().
		WhereEq("status", models.NoticeStatusNormal).
		OrderByDesc("id").
		Limit(10).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	if err := models.PopulateNoticesCreatorName(r, notices); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": notices,
	})
}

func Show(r *web.Request) *web.Response {
	notice, err := model.FromRoute[models.Notice](r, "notice")
	if err != nil {
		return web.Fail(err)
	}

	if err := notice.PopulateCreatorName(r); err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"data": notice,
	})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[NoticeInput]()
	if err != nil {
		return web.Fail(err)
	}

	var creatorID *int64
	if admin := adminauth.Current(r); admin != nil {
		id := admin.ID
		creatorID = &id
	}

	notice := models.Notice{
		Title:     form.Title,
		Type:      form.Type,
		Content:   form.Content,
		Status:    form.Status,
		CreatorID: creatorID,
		Remark:    form.Remark,
	}
	if err := model.Create(r, &notice); err != nil {
		return web.Fail(err)
	}

	if err := notice.PopulateCreatorName(r); err != nil {
		return web.Fail(err)
	}

	if notice.Status == models.NoticeStatusNormal {
		broadcastNoticeChange(r, events.AdminNoticeChanged{
			Action: "created",
			Notice: &notice,
		})
	}

	return web.JSON(map[string]any{
		"message": "创建成功",
		"data":    notice,
	}).WithStatus(http.StatusCreated)
}

func Update(r *web.Request) *web.Response {
	notice, err := model.FromRoute[models.Notice](r, "notice")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[NoticeInput]()
	if err != nil {
		return web.Fail(err)
	}

	prevStatus := notice.Status
	if err := model.Update(r, &notice, db.Values{
		"title":   form.Title,
		"type":    form.Type,
		"content": form.Content,
		"status":  form.Status,
		"remark":  form.Remark,
	}); err != nil {
		return web.Fail(err)
	}

	if err := notice.PopulateCreatorName(r); err != nil {
		return web.Fail(err)
	}

	if notice.Status == models.NoticeStatusClosed {
		broadcastNoticeChange(r, events.AdminNoticeChanged{
			Action:     "closed",
			Notice:     &notice,
			DeletedIDs: []int64{notice.ID},
		})
	} else {
		action := "updated"
		if prevStatus == models.NoticeStatusClosed {
			action = "created"
		}
		broadcastNoticeChange(r, events.AdminNoticeChanged{
			Action: action,
			Notice: &notice,
		})
	}

	return web.JSON(map[string]any{
		"message": "更新成功",
		"data":    notice,
	})
}

func Destroy(r *web.Request) *web.Response {
	notice, err := model.FromRoute[models.Notice](r, "notice")
	if err != nil {
		return web.Fail(err)
	}

	deletedID := notice.ID
	if err := model.Delete(r, &notice); err != nil {
		return web.Fail(err)
	}

	broadcastNoticeChange(r, events.AdminNoticeChanged{
		Action:     "deleted",
		DeletedIDs: []int64{deletedID},
	})

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func BatchDestroy(r *web.Request) *web.Response {
	form, err := r.Validate[BatchDestroyInput]()
	if err != nil {
		return web.Fail(err)
	}

	if _, err := model.Query[models.Notice]().WhereIn("id", form.IDs).Delete(r); err != nil {
		return web.Fail(err)
	}

	broadcastNoticeChange(r, events.AdminNoticeChanged{
		Action:     "deleted",
		DeletedIDs: form.IDs,
	})

	return web.JSON(map[string]any{
		"message": "删除成功",
	})
}

func broadcastNoticeChange(r *web.Request, evt events.AdminNoticeChanged) {
	if err := event.Dispatch(r, evt); err != nil {
		slog.WarnContext(r, "Admin notice broadcast failed", "action", evt.Action, "error", err)
	}
}
