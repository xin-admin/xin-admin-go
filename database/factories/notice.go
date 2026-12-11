package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Notice = factory.New(func(fake *factory.Faker) models.Notice {
	content := fake.Paragraph()
	return models.Notice{
		Title:   fake.Sentence(),
		Type:    models.NoticeTypeNotice,
		Content: &content,
		Status:  models.NoticeStatusNormal,
	}
})
