package models

import "time"

type LoginRecord struct {
	ID            int64     `json:"id"`
	Username      string    `json:"username"`
	UserID        int64     `json:"user_id"`
	IPAddr        string    `json:"ipaddr" db:"ipaddr"`
	LoginLocation string    `json:"login_location"`
	Browser       string    `json:"browser"`
	OS            string    `json:"os"`
	Status        string    `json:"status"`
	Msg           string    `json:"msg"`
	LoginTime     time.Time `json:"login_time"`
}

func (LoginRecord) TableName() string {
	return "admins_login_record"
}
