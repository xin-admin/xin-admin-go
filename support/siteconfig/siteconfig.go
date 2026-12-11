package siteconfig

import (
	"encoding/json"
	"strconv"
	"strings"
)

type Type string

const (
	Input       Type = "Input"
	TextArea    Type = "TextArea"
	InputNumber Type = "InputNumber"
	Switch      Type = "Switch"
	Radio       Type = "Radio"
	Checkbox    Type = "Checkbox"
)

func IsValid(v string) bool {
	switch Type(v) {
	case Input, TextArea, InputNumber, Switch, Radio, Checkbox:
		return true
	default:
		return false
	}
}

func CastValue(t Type, raw *string) any {
	if raw == nil {
		return nil
	}

	val := *raw
	switch t {
	case InputNumber:
		return castNumber(val)
	case Switch:
		return castBoolean(val)
	case Checkbox:
		return castArray(val)
	default:
		return val
	}
}

func castNumber(val string) any {
	trimmed := strings.TrimSpace(val)
	if trimmed == "" {
		return nil
	}
	if strings.Contains(trimmed, ".") {
		f, err := strconv.ParseFloat(trimmed, 64)
		if err == nil {
			return f
		}
		return nil
	}
	n, err := strconv.ParseInt(trimmed, 10, 64)
	if err == nil {
		return n
	}
	return nil
}

func castBoolean(val string) bool {
	switch strings.ToLower(strings.TrimSpace(val)) {
	case "1", "true", "on", "yes", "y":
		return true
	case "0", "false", "off", "no", "n", "":
		return false
	default:
		return true
	}
}

func castArray(val string) []any {
	trimmed := strings.TrimSpace(val)
	if trimmed == "" {
		return []any{}
	}

	var decoded []any
	if err := json.Unmarshal([]byte(trimmed), &decoded); err == nil {
		return decoded
	}

	if strings.ContainsAny(trimmed, ",，") {
		normalized := strings.ReplaceAll(trimmed, "，", ",")
		parts := strings.Split(normalized, ",")
		out := make([]any, 0, len(parts))
		for _, p := range parts {
			if s := strings.TrimSpace(p); s != "" {
				out = append(out, s)
			}
		}
		return out
	}

	return []any{trimmed}
}

func ParseOptionsJSON(options *string) string {
	if options == nil || strings.TrimSpace(*options) == "" {
		return "{}"
	}

	type optionEntry struct {
		Label string `json:"label"`
		Value string `json:"value"`
	}

	lines := splitLines(strings.TrimSpace(*options))
	result := make([]optionEntry, 0, len(lines))
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" || !strings.Contains(line, "=") {
			continue
		}
		optionValue, label, _ := strings.Cut(line, "=")
		result = append(result, optionEntry{
			Label: strings.TrimSpace(label),
			Value: strings.TrimSpace(optionValue),
		})
	}

	encoded, err := json.Marshal(result)
	if err != nil {
		return "{}"
	}
	return string(encoded)
}

func ParsePropsJSON(props *string) string {
	if props == nil || strings.TrimSpace(*props) == "" {
		return "{}"
	}

	lines := splitLines(strings.TrimSpace(*props))
	result := make(map[string]any, len(lines))
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" || !strings.Contains(line, "=") {
			continue
		}
		propKey, propValue, _ := strings.Cut(line, "=")
		trimmedValue := strings.TrimSpace(propValue)
		switch trimmedValue {
		case "true":
			result[strings.TrimSpace(propKey)] = true
		case "false":
			result[strings.TrimSpace(propKey)] = false
		default:
			result[strings.TrimSpace(propKey)] = trimmedValue
		}
	}

	encoded, err := json.Marshal(result)
	if err != nil {
		return "{}"
	}
	return string(encoded)
}

func splitLines(s string) []string {
	s = strings.ReplaceAll(s, "\r\n", "\n")
	s = strings.ReplaceAll(s, "\r", "\n")
	return strings.Split(s, "\n")
}
