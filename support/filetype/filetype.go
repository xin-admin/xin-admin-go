package filetype

import (
	"slices"
	"strings"
)

type Type int

const (
	Image    Type = 10
	Audio    Type = 20
	Video    Type = 30
	Zip      Type = 40
	Document Type = 50
	Annex    Type = 99
)

func (t Type) Label() string {
	switch t {
	case Image:
		return "图片"
	case Audio:
		return "音频"
	case Video:
		return "视频"
	case Zip:
		return "压缩包"
	case Document:
		return "文档"
	default:
		return "附件"
	}
}

func (t Type) PreviewPath() string {
	switch t {
	case Image:
		return "static/image.svg"
	case Audio:
		return "static/audio.svg"
	case Video:
		return "static/video.svg"
	case Zip:
		return "static/zip.svg"
	case Document:
		return "static/document.svg"
	default:
		return "static/annex.svg"
	}
}

func (t Type) Extensions() []string {
	switch t {
	case Image:
		return []string{"jpg", "jpeg", "png", "bmp", "gif", "avif", "webp", "svg", "ico"}
	case Audio:
		return []string{"mp3", "wma", "wav", "ape", "flac", "ogg", "aac"}
	case Video:
		return []string{"mp4", "mov", "wmv", "flv", "avl", "webm", "mkv"}
	case Document:
		return []string{"pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "md", "csv"}
	case Zip:
		return []string{"zip", "rar", "7z", "tar", "gz"}
	default:
		return []string{"*"}
	}
}

func GuessFromExtension(extension string) Type {
	ext := strings.ToLower(strings.TrimPrefix(extension, "."))
	for _, candidate := range []Type{Image, Audio, Video, Zip, Document} {
		if slices.Contains(candidate.Extensions(), ext) {
			return candidate
		}
	}
	return Annex
}

func FromInt(v int) Type {
	switch Type(v) {
	case Image, Audio, Video, Zip, Document, Annex:
		return Type(v)
	default:
		return Annex
	}
}
