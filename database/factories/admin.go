package factories

import (
	"fmt"
	"sync/atomic"

	"go.laravel.com/factory"

	"app/models"
)

var adminSeq atomic.Int64

var Admin = factory.New(func(fake *factory.Faker) models.Admin {
	n := adminSeq.Add(1)
	return models.Admin{
		Username: fmt.Sprintf("admin_%d", n),
		Nickname: fmt.Sprintf("管理员%d", n),
		Email:    fake.Unique().Email(),
		Password: fake.Password(),
		Mobile:   "13800138000",
		Sex:      0,
		DeptID:   0,
		Status:   1,
	}
})
