package services

import (
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type LoginRecordService struct{}

func (s *LoginRecordService) Record(r *web.Request, admin *models.Admin, identifier string, success bool, msg string) (*models.LoginRecord, error) {
	ip := r.IP()
	userAgent := r.UserAgent()

	username := truncateRunes(identifier, 20)
	var userID int64
	if admin != nil {
		username = admin.Username
		userID = admin.ID
	}

	status := "1"
	if success {
		status = "0"
	}

	record := models.LoginRecord{
		Username:      username,
		UserID:        userID,
		IPAddr:        ip,
		LoginLocation: resolveLocation(ip),
		Browser:       parseBrowser(userAgent),
		OS:            parseOS(userAgent),
		Status:        status,
		Msg:           msg,
		LoginTime:     date.Now(r),
	}

	if err := model.Create(r, &record); err != nil {
		return nil, err
	}

	return &record, nil
}

func truncateRunes(s string, max int) string {
	runes := []rune(s)
	if len(runes) <= max {
		return s
	}
	return string(runes[:max])
}

func resolveLocation(ip string) string {
	switch ip {
	case "127.0.0.1", "::1", "localhost", "":
		return "本地"
	default:
		return "未知"
	}
}

func parseBrowser(ua string) string {
	switch {
	case strings.Contains(ua, "Edg"):
		return "Edge"
	case strings.Contains(ua, "Firefox"):
		return "Firefox"
	case strings.Contains(ua, "Chrome"):
		return "Chrome"
	case strings.Contains(ua, "Safari"):
		return "Safari"
	case strings.Contains(ua, "MSIE"), strings.Contains(ua, "Trident"):
		return "IE"
	default:
		return "Unknown"
	}
}

func parseOS(ua string) string {
	switch {
	case strings.Contains(ua, "Windows"):
		return "Windows"
	case strings.Contains(ua, "Android"):
		return "Android"
	case strings.Contains(ua, "iPhone"), strings.Contains(ua, "iPad"):
		return "iOS"
	case strings.Contains(ua, "Macintosh"), strings.Contains(ua, "Mac OS"):
		return "Mac OS"
	case strings.Contains(ua, "Linux"):
		return "Linux"
	default:
		return "Unknown"
	}
}
