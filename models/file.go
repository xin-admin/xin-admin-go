package models

import (
	"context"
	"strings"
	"time"

	"go.laravel.com/config"
	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/storage"

	"app/support/filetype"
)

type FileGroup struct {
	ID        int64     `json:"id"`
	ParentID  int64     `json:"parent_id"`
	Name      string    `json:"name"`
	Sort      int       `json:"sort"`
	Describe  *string   `json:"describe"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	CountFiles int         `json:"count_files" db:"-"`
	Children   []FileGroup `json:"children,omitzero" db:"-"`
}

func (FileGroup) TableName() string {
	return "sys_file_group"
}

func PopulateFileGroupCounts(ctx context.Context, groups []FileGroup) error {
	if len(groups) == 0 {
		return nil
	}

	ids := make([]int64, len(groups))
	for i := range groups {
		ids[i] = groups[i].ID
	}

	type countRow struct {
		GroupID int64 `db:"group_id"`
		Cnt     int   `db:"cnt"`
	}

	rows, err := db.Table("sys_file").
		WhereIn("group_id", ids).
		WhereNull("deleted_at").
		Select("group_id").
		SelectRaw("COUNT(*) as cnt").
		GroupBy("group_id").
		Get[countRow](ctx)
	if err != nil {
		return err
	}

	counts := make(map[int64]int, len(rows))
	for _, r := range rows {
		counts[r.GroupID] = r.Cnt
	}

	for i := range groups {
		groups[i].CountFiles = counts[groups[i].ID]
	}

	return nil
}

func BuildFileGroupTree(items []FileGroup, parentID int64) []FileGroup {
	tree := make([]FileGroup, 0)
	for _, item := range items {
		if item.ParentID != parentID {
			continue
		}
		children := BuildFileGroupTree(items, item.ID)
		if len(children) > 0 {
			item.Children = children
		}
		tree = append(tree, item)
	}
	return tree
}

type SysFile struct {
	ID         int64      `json:"id"`
	GroupID    int64      `json:"group_id"`
	Channel    int        `json:"channel"`
	FileType   int        `json:"file_type"`
	FileName   string     `json:"file_name"`
	FilePath   string     `json:"file_path"`
	FileSize   int64      `json:"file_size"`
	FileExt    string     `json:"file_ext"`
	UploaderID *int64     `json:"uploader_id"`
	DeletedAt  *time.Time `json:"deleted_at"`
	CreatedAt  time.Time  `json:"created_at"`
	UpdatedAt  time.Time  `json:"updated_at"`

	PreviewURL string `json:"preview_url" db:"-"`
	FileURL    string `json:"file_url" db:"-"`
}

func (SysFile) TableName() string {
	return "sys_file"
}

func ActiveFiles() *model.Builder[SysFile] {
	return model.Query[SysFile]().WhereNull("deleted_at")
}

func TrashedFiles() *model.Builder[SysFile] {
	return model.Query[SysFile]().WhereNotNull("deleted_at")
}

func (f *SysFile) PopulateURLs(ctx context.Context) {
	resolved := resolveFileURL(ctx, f.FilePath)
	f.FileURL = resolved

	ft := filetype.FromInt(f.FileType)
	if ft == filetype.Image {
		f.PreviewURL = resolved
		return
	}

	baseURL := strings.TrimRight(config.From(ctx).App.URL, "/")
	f.PreviewURL = baseURL + "/" + ft.PreviewPath()
}

func PopulateFilesURLs(ctx context.Context, files []SysFile) {
	for i := range files {
		files[i].PopulateURLs(ctx)
	}
}

func resolveFileURL(ctx context.Context, filePath string) string {
	if filePath == "" {
		return ""
	}

	if u, err := storage.URL(ctx, filePath); err == nil && u != "" {
		return u
	}

	if u, err := storage.TemporaryURL(ctx, filePath, 30*time.Minute); err == nil && u != "" {
		return u
	}

	return "/storage/" + strings.TrimLeft(filePath, "/")
}
