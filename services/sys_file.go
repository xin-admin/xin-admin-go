package services

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"path/filepath"
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/web"

	"app/models"
	"app/support/filetype"
)

var (
	ErrFileNotFound        = errors.New("文件不存在")
	ErrStorageFileNotFound = errors.New("存储文件不存在")
	ErrSourceFileNotFound  = errors.New("源文件不存在")
	ErrTrashedFileNotFound = errors.New("回收站中不存在该文件")
)

type SysFileService struct{}

func (s *SysFileService) Upload(ctx context.Context, upload *web.Upload, groupID int64, channel int, uploaderID *int64) (models.SysFile, error) {
	ext := strings.ToLower(strings.TrimPrefix(filepath.Ext(upload.Name), "."))
	if ext == "" {
		ext = strings.ToLower(upload.Extension())
	}
	ft := filetype.GuessFromExtension(ext)
	dir := date.Now(ctx).Format("20060102")

	storedPath, err := upload.Store(ctx, storage.From(ctx), dir)
	if err != nil {
		return models.SysFile{}, err
	}

	if ext == "" {
		ext = strings.ToLower(strings.TrimPrefix(filepath.Ext(storedPath), "."))
		ft = filetype.GuessFromExtension(ext)
	}

	record := models.SysFile{
		GroupID:    groupID,
		Channel:    channel,
		FileType:   int(ft),
		FileName:   upload.Name,
		FilePath:   storedPath,
		FileSize:   upload.Size,
		FileExt:    ext,
		UploaderID: uploaderID,
	}

	if err := model.Create(ctx, &record); err != nil {
		return models.SysFile{}, err
	}

	record.PopulateURLs(ctx)
	return record, nil
}

func (s *SysFileService) Delete(ctx context.Context, id int64) (bool, error) {
	now := date.Now(ctx)
	affected, err := models.ActiveFiles().WhereEq("id", id).Update(ctx, db.Values{"deleted_at": now})
	if err != nil {
		return false, err
	}
	return affected > 0, nil
}

func (s *SysFileService) BatchDelete(ctx context.Context, ids []int64) (int64, error) {
	now := date.Now(ctx)
	return models.ActiveFiles().WhereIn("id", ids).Update(ctx, db.Values{"deleted_at": now})
}

func (s *SysFileService) Restore(ctx context.Context, id int64) (bool, error) {
	affected, err := models.TrashedFiles().WhereEq("id", id).Update(ctx, db.Values{"deleted_at": nil})
	if err != nil {
		return false, err
	}
	return affected > 0, nil
}

func (s *SysFileService) BatchRestore(ctx context.Context, ids []int64) (int64, error) {
	return models.TrashedFiles().WhereIn("id", ids).Update(ctx, db.Values{"deleted_at": nil})
}

func (s *SysFileService) ForceDelete(ctx context.Context, id int64) (bool, error) {
	file, err := model.Query[models.SysFile]().Find(ctx, id)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); ok {
			return false, nil
		}
		return false, err
	}

	_ = storage.Delete(ctx, file.FilePath)
	if err := model.Delete(ctx, &file); err != nil {
		return false, err
	}
	return true, nil
}

func (s *SysFileService) BatchForceDelete(ctx context.Context, ids []int64) (int, error) {
	files, err := model.Query[models.SysFile]().WhereIn("id", ids).Get(ctx)
	if err != nil {
		return 0, err
	}
	if len(files) == 0 {
		return 0, nil
	}

	count := 0
	for i := range files {
		_ = storage.Delete(ctx, files[i].FilePath)
		if err := model.Delete(ctx, &files[i]); err == nil {
			count++
		}
	}
	return count, nil
}

func (s *SysFileService) CleanTrashed(ctx context.Context) (int, error) {
	files, err := models.TrashedFiles().Get(ctx)
	if err != nil {
		return 0, err
	}
	if len(files) == 0 {
		return 0, nil
	}

	count := 0
	for i := range files {
		_ = storage.Delete(ctx, files[i].FilePath)
		if err := model.Delete(ctx, &files[i]); err == nil {
			count++
		}
	}
	return count, nil
}

func (s *SysFileService) Copy(ctx context.Context, id int64, targetGroupID int64, uploaderID *int64) (models.SysFile, error) {
	file, err := models.ActiveFiles().Find(ctx, id)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); ok {
			return models.SysFile{}, ErrFileNotFound
		}
		return models.SysFile{}, err
	}

	exists, err := storage.Exists(ctx, file.FilePath)
	if err != nil {
		return models.SysFile{}, err
	}
	if !exists {
		return models.SysFile{}, ErrSourceFileNotFound
	}

	newPath := generateCopyPath(ctx, file.FileExt)
	if err := storage.Copy(ctx, file.FilePath, newPath); err != nil {
		return models.SysFile{}, err
	}

	effectiveUploader := file.UploaderID
	if uploaderID != nil {
		effectiveUploader = uploaderID
	}

	copied := models.SysFile{
		GroupID:    targetGroupID,
		Channel:    file.Channel,
		FileType:   file.FileType,
		FileName:   file.FileName,
		FilePath:   newPath,
		FileSize:   file.FileSize,
		FileExt:    file.FileExt,
		UploaderID: effectiveUploader,
	}

	if err := model.Create(ctx, &copied); err != nil {
		return models.SysFile{}, err
	}

	copied.PopulateURLs(ctx)
	return copied, nil
}

func (s *SysFileService) BatchCopy(ctx context.Context, ids []int64, targetGroupID int64, uploaderID *int64) ([]models.SysFile, error) {
	copied := make([]models.SysFile, 0, len(ids))
	for _, id := range ids {
		item, err := s.Copy(ctx, id, targetGroupID, uploaderID)
		if err != nil {
			return nil, err
		}
		copied = append(copied, item)
	}
	return copied, nil
}

func (s *SysFileService) Move(ctx context.Context, id int64, targetGroupID int64) (bool, error) {
	affected, err := models.ActiveFiles().WhereEq("id", id).Update(ctx, db.Values{"group_id": targetGroupID})
	if err != nil {
		return false, err
	}
	return affected > 0, nil
}

func (s *SysFileService) BatchMove(ctx context.Context, ids []int64, targetGroupID int64) (int64, error) {
	return models.ActiveFiles().WhereIn("id", ids).Update(ctx, db.Values{"group_id": targetGroupID})
}

func (s *SysFileService) Rename(ctx context.Context, id int64, newName string) (models.SysFile, error) {
	file, err := models.ActiveFiles().Find(ctx, id)
	if err != nil {
		if _, ok := errors.AsType[*db.NotFoundError](err); ok {
			return models.SysFile{}, ErrFileNotFound
		}
		return models.SysFile{}, err
	}

	if err := model.Update(ctx, &file, db.Values{"file_name": newName}); err != nil {
		return models.SysFile{}, err
	}

	file.PopulateURLs(ctx)
	return file, nil
}

func generateCopyPath(ctx context.Context, ext string) string {
	var b [20]byte
	_, _ = rand.Read(b[:])
	name := hex.EncodeToString(b[:])
	if ext != "" {
		name += "." + ext
	}
	return date.Now(ctx).Format("20060102") + "/" + name
}
