package adminfiles

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/adminauth"
	"app/models"
	"app/services"
	"app/support/tablequery"
)

type UploadInput struct {
	File    *web.Upload `json:"file"`
	GroupID *int64      `json:"group_id"`
}

func (f *UploadInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.File, rule.Required, rule.File),
		rule.Field(&f.GroupID, rule.Func(func(ctx context.Context, field validation.Field) error {
			if f.GroupID == nil || *f.GroupID == 0 {
				return nil
			}
			exists, err := model.Query[models.FileGroup]().WhereEq("id", *f.GroupID).Exists(ctx)
			if err != nil {
				return err
			}
			if !exists {
				return field.Fail("目标分组不存在。")
			}
			return nil
		})),
	)
}

type BatchIDsInput struct {
	IDs []int64 `json:"ids"`
}

func (f *BatchIDsInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.IDs, rule.Required, rule.Min(1)),
	)
}

type MoveOrCopyInput struct {
	GroupID int64           `json:"group_id"`
	IDs     json.RawMessage `json:"ids"`
}

type RenameInput struct {
	Name string `json:"name"`
}

func (f *RenameInput) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
	)
}

func Index(r *web.Request) *web.Response {
	q := models.ActiveFiles()
	q, hasSorter := tablequery.Apply(r, q, tablequery.Options{
		SearchFields: map[string]string{
			"group_id":  "=",
			"file_name": "like",
			"file_type": "=",
		},
		QuickSearchFields: []string{"file_name"},
		FilterableColumns: []string{"file_type", "group_id"},
		SortableColumns:   []string{"id", "file_size", "created_at"},
	})

	if name := strings.TrimSpace(r.URL.Query().Get("name")); name != "" && strings.TrimSpace(r.URL.Query().Get("file_name")) == "" {
		q = q.Where("file_name", "like", "%"+tablequery.EscapeLike(name)+"%")
	}

	if !hasSorter {
		q = q.OrderByDesc("id")
	}

	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	models.PopulateFilesURLs(r, page.Data)
	return web.JSON(page)
}

func Upload(r *web.Request) *web.Response {
	form, err := r.Validate[UploadInput]()
	if err != nil {
		return web.Fail(err)
	}

	var groupID int64
	if form.GroupID != nil {
		groupID = *form.GroupID
	}

	var uploaderID *int64
	if admin := adminauth.Current(r); admin != nil {
		id := admin.ID
		uploaderID = &id
	}

	uploaded, err := services.From(r).SysFiles.Upload(r, form.File, groupID, 10, uploaderID)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "上传成功",
		"data":    uploaded,
	}).WithStatus(http.StatusCreated)
}

func Trashed(r *web.Request) *web.Response {
	q := models.TrashedFiles().OrderByDesc("deleted_at").OrderByDesc("id")
	page, err := tablequery.Paginate(r, q, 15)
	if err != nil {
		return web.Fail(err)
	}

	models.PopulateFilesURLs(r, page.Data)
	return web.JSON(page)
}

func Destroy(r *web.Request) *web.Response {
	fileID, err := r.PathInt("file")
	if err != nil {
		return web.Fail(err)
	}

	deleted, err := services.From(r).SysFiles.Delete(r, fileID)
	if err != nil {
		return web.Fail(err)
	}
	if !deleted {
		return web.JSON(map[string]any{"message": "文件不存在"}).WithStatus(http.StatusNotFound)
	}

	return web.JSON(map[string]any{"message": "删除成功"})
}

func BatchDestroy(r *web.Request) *web.Response {
	form, err := r.Validate[BatchIDsInput]()
	if err != nil {
		return web.Fail(err)
	}

	count, err := services.From(r).SysFiles.BatchDelete(r, form.IDs)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "批量删除成功",
		"data":    map[string]any{"count": count},
	})
}

func ForceDestroy(r *web.Request) *web.Response {
	fileID, err := r.PathInt("file")
	if err != nil {
		return web.Fail(err)
	}

	deleted, err := services.From(r).SysFiles.ForceDelete(r, fileID)
	if err != nil {
		return web.Fail(err)
	}
	if !deleted {
		return web.JSON(map[string]any{"message": "文件不存在"}).WithStatus(http.StatusNotFound)
	}

	return web.JSON(map[string]any{"message": "彻底删除成功"})
}

func BatchForceDestroy(r *web.Request) *web.Response {
	form, err := r.Validate[BatchIDsInput]()
	if err != nil {
		return web.Fail(err)
	}

	count, err := services.From(r).SysFiles.BatchForceDelete(r, form.IDs)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "批量彻底删除成功",
		"data":    map[string]any{"count": count},
	})
}

func Restore(r *web.Request) *web.Response {
	fileID, err := r.PathInt("file")
	if err != nil {
		return web.Fail(err)
	}

	restored, err := services.From(r).SysFiles.Restore(r, fileID)
	if err != nil {
		return web.Fail(err)
	}
	if !restored {
		return web.JSON(map[string]any{"message": "回收站中不存在该文件"}).WithStatus(http.StatusNotFound)
	}

	return web.JSON(map[string]any{"message": "恢复成功"})
}

func BatchRestore(r *web.Request) *web.Response {
	form, err := r.Validate[BatchIDsInput]()
	if err != nil {
		return web.Fail(err)
	}

	count, err := services.From(r).SysFiles.BatchRestore(r, form.IDs)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "批量恢复成功",
		"data":    map[string]any{"count": count},
	})
}

func CleanTrashed(r *web.Request) *web.Response {
	count, err := services.From(r).SysFiles.CleanTrashed(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "回收站已清空",
		"data":    map[string]any{"count": count},
	})
}

func Copy(r *web.Request) *web.Response {
	groupID, ids, isBatch, resp := parseMoveOrCopy(r)
	if resp != nil {
		return resp
	}

	var uploaderID *int64
	if admin := adminauth.Current(r); admin != nil {
		id := admin.ID
		uploaderID = &id
	}

	svc := services.From(r).SysFiles
	if isBatch {
		copied, err := svc.BatchCopy(r, ids, groupID, uploaderID)
		if err != nil {
			if errors.Is(err, services.ErrFileNotFound) || errors.Is(err, services.ErrSourceFileNotFound) {
				return web.JSON(map[string]any{"message": err.Error()}).WithStatus(http.StatusNotFound)
			}
			return web.Fail(err)
		}
		return web.JSON(map[string]any{
			"message": "复制成功",
			"data":    copied,
		})
	}

	copied, err := svc.Copy(r, ids[0], groupID, uploaderID)
	if err != nil {
		if errors.Is(err, services.ErrFileNotFound) || errors.Is(err, services.ErrSourceFileNotFound) {
			return web.JSON(map[string]any{"message": err.Error()}).WithStatus(http.StatusNotFound)
		}
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "复制成功",
		"data":    copied,
	})
}

func Move(r *web.Request) *web.Response {
	groupID, ids, isBatch, resp := parseMoveOrCopy(r)
	if resp != nil {
		return resp
	}

	svc := services.From(r).SysFiles
	if isBatch {
		count, err := svc.BatchMove(r, ids, groupID)
		if err != nil {
			return web.Fail(err)
		}
		return web.JSON(map[string]any{
			"message": "移动成功",
			"data":    map[string]any{"count": count},
		})
	}

	moved, err := svc.Move(r, ids[0], groupID)
	if err != nil {
		return web.Fail(err)
	}
	if !moved {
		return web.JSON(map[string]any{"message": "文件不存在"}).WithStatus(http.StatusNotFound)
	}

	return web.JSON(map[string]any{"message": "移动成功"})
}

func Rename(r *web.Request) *web.Response {
	fileID, err := r.PathInt("file")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[RenameInput]()
	if err != nil {
		return web.Fail(err)
	}

	renamed, err := services.From(r).SysFiles.Rename(r, fileID, form.Name)
	if err != nil {
		if errors.Is(err, services.ErrFileNotFound) {
			return web.JSON(map[string]any{"message": err.Error()}).WithStatus(http.StatusNotFound)
		}
		return web.Fail(err)
	}

	return web.JSON(map[string]any{
		"message": "重命名成功",
		"data":    renamed,
	})
}

func Download(r *web.Request) *web.Response {
	fileID, err := r.PathInt("file")
	if err != nil {
		return web.Fail(err)
	}

	file, err := models.ActiveFiles().Find(r, fileID)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); ok {
			return web.JSON(map[string]any{"message": "文件不存在"}).WithStatus(http.StatusNotFound)
		}
		return web.Fail(err)
	}

	exists, err := storage.Exists(r, file.FilePath)
	if err != nil {
		return web.Fail(err)
	}
	if !exists {
		return web.JSON(map[string]any{"message": "存储文件不存在"}).WithStatus(http.StatusNotFound)
	}

	return web.DiskDownload(storage.From(r), file.FilePath, file.FileName)
}

func parseMoveOrCopy(r *web.Request) (int64, []int64, bool, *web.Response) {
	input, err := r.JSON[MoveOrCopyInput]()
	if err != nil {
		return 0, nil, false, web.Fail(err)
	}

	if input.GroupID != 0 {
		exists, err := model.Query[models.FileGroup]().WhereEq("id", input.GroupID).Exists(r)
		if err != nil {
			return 0, nil, false, web.Fail(err)
		}
		if !exists {
			return 0, nil, false, web.JSON(map[string]any{
				"message": "目标分组不存在。",
				"errors":  map[string][]string{"group_id": {"目标分组不存在。"}},
			}).WithStatus(http.StatusUnprocessableEntity)
		}
	}

	raw := strings.TrimSpace(string(input.IDs))
	if raw == "" || raw == "null" {
		return 0, nil, false, web.JSON(map[string]any{
			"message": "请选择需要操作的文件。",
			"errors":  map[string][]string{"ids": {"请选择需要操作的文件。"}},
		}).WithStatus(http.StatusUnprocessableEntity)
	}

	if strings.HasPrefix(raw, "[") {
		var list []any
		if err := json.Unmarshal([]byte(raw), &list); err != nil || len(list) == 0 {
			return 0, nil, false, web.JSON(map[string]any{
				"message": "请选择需要操作的文件。",
				"errors":  map[string][]string{"ids": {"请选择需要操作的文件。"}},
			}).WithStatus(http.StatusUnprocessableEntity)
		}
		ids := make([]int64, 0, len(list))
		for _, item := range list {
			id, ok := parseIDValue(item)
			if !ok {
				return 0, nil, false, web.JSON(map[string]any{
					"message": "文件 ID 必须为数字。",
					"errors":  map[string][]string{"ids": {"文件 ID 必须为数字。"}},
				}).WithStatus(http.StatusUnprocessableEntity)
			}
			ids = append(ids, id)
		}
		return input.GroupID, ids, true, nil
	}

	var single any
	if err := json.Unmarshal([]byte(raw), &single); err != nil {
		return 0, nil, false, web.JSON(map[string]any{
			"message": "文件 ID 必须为数字。",
			"errors":  map[string][]string{"ids": {"文件 ID 必须为数字。"}},
		}).WithStatus(http.StatusUnprocessableEntity)
	}
	id, ok := parseIDValue(single)
	if !ok {
		return 0, nil, false, web.JSON(map[string]any{
			"message": "文件 ID 必须为数字。",
			"errors":  map[string][]string{"ids": {"文件 ID 必须为数字。"}},
		}).WithStatus(http.StatusUnprocessableEntity)
	}
	return input.GroupID, []int64{id}, false, nil
}

func parseIDValue(v any) (int64, bool) {
	switch val := v.(type) {
	case float64:
		if val == float64(int64(val)) {
			return int64(val), true
		}
	case string:
		if n, err := strconv.ParseInt(strings.TrimSpace(val), 10, 64); err == nil {
			return n, true
		}
	}
	return 0, false
}
