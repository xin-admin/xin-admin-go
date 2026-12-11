import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
export const info = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: info.url(options),
    method: 'get',
})

info.definition = {
    methods: ["get","head"],
    url: '/admin/system/info',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
info.url = (options?: RouteQueryOptions) => {
    return info.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
info.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: info.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
info.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: info.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
    const infoForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: info.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
        infoForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: info.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ProfileController::info
 * @see app/Http/Controllers/Admin/ProfileController.php:25
 * @route '/admin/system/info'
 */
        infoForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: info.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    info.form = infoForm
/**
* @see \App\Http\Controllers\Admin\ProfileController::updateInfo
 * @see app/Http/Controllers/Admin/ProfileController.php:42
 * @route '/admin/system/update-info'
 */
export const updateInfo = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateInfo.url(options),
    method: 'put',
})

updateInfo.definition = {
    methods: ["put"],
    url: '/admin/system/update-info',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\ProfileController::updateInfo
 * @see app/Http/Controllers/Admin/ProfileController.php:42
 * @route '/admin/system/update-info'
 */
updateInfo.url = (options?: RouteQueryOptions) => {
    return updateInfo.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProfileController::updateInfo
 * @see app/Http/Controllers/Admin/ProfileController.php:42
 * @route '/admin/system/update-info'
 */
updateInfo.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateInfo.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\ProfileController::updateInfo
 * @see app/Http/Controllers/Admin/ProfileController.php:42
 * @route '/admin/system/update-info'
 */
    const updateInfoForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateInfo.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ProfileController::updateInfo
 * @see app/Http/Controllers/Admin/ProfileController.php:42
 * @route '/admin/system/update-info'
 */
        updateInfoForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateInfo.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateInfo.form = updateInfoForm
/**
* @see \App\Http\Controllers\Admin\ProfileController::updatePassword
 * @see app/Http/Controllers/Admin/ProfileController.php:57
 * @route '/admin/system/update-password'
 */
export const updatePassword = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePassword.url(options),
    method: 'put',
})

updatePassword.definition = {
    methods: ["put"],
    url: '/admin/system/update-password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\ProfileController::updatePassword
 * @see app/Http/Controllers/Admin/ProfileController.php:57
 * @route '/admin/system/update-password'
 */
updatePassword.url = (options?: RouteQueryOptions) => {
    return updatePassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProfileController::updatePassword
 * @see app/Http/Controllers/Admin/ProfileController.php:57
 * @route '/admin/system/update-password'
 */
updatePassword.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updatePassword.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\ProfileController::updatePassword
 * @see app/Http/Controllers/Admin/ProfileController.php:57
 * @route '/admin/system/update-password'
 */
    const updatePasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePassword.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ProfileController::updatePassword
 * @see app/Http/Controllers/Admin/ProfileController.php:57
 * @route '/admin/system/update-password'
 */
        updatePasswordForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updatePassword.form = updatePasswordForm
/**
* @see \App\Http\Controllers\Admin\ProfileController::uploadAvatar
 * @see app/Http/Controllers/Admin/ProfileController.php:81
 * @route '/admin/system/upload-avatar'
 */
export const uploadAvatar = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadAvatar.url(options),
    method: 'post',
})

uploadAvatar.definition = {
    methods: ["post"],
    url: '/admin/system/upload-avatar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ProfileController::uploadAvatar
 * @see app/Http/Controllers/Admin/ProfileController.php:81
 * @route '/admin/system/upload-avatar'
 */
uploadAvatar.url = (options?: RouteQueryOptions) => {
    return uploadAvatar.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProfileController::uploadAvatar
 * @see app/Http/Controllers/Admin/ProfileController.php:81
 * @route '/admin/system/upload-avatar'
 */
uploadAvatar.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadAvatar.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ProfileController::uploadAvatar
 * @see app/Http/Controllers/Admin/ProfileController.php:81
 * @route '/admin/system/upload-avatar'
 */
    const uploadAvatarForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: uploadAvatar.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ProfileController::uploadAvatar
 * @see app/Http/Controllers/Admin/ProfileController.php:81
 * @route '/admin/system/upload-avatar'
 */
        uploadAvatarForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: uploadAvatar.url(options),
            method: 'post',
        })
    
    uploadAvatar.form = uploadAvatarForm
/**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
export const loginRecords = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: loginRecords.url(options),
    method: 'get',
})

loginRecords.definition = {
    methods: ["get","head"],
    url: '/admin/system/login-record',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
loginRecords.url = (options?: RouteQueryOptions) => {
    return loginRecords.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
loginRecords.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: loginRecords.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
loginRecords.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: loginRecords.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
    const loginRecordsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: loginRecords.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
        loginRecordsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: loginRecords.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ProfileController::loginRecords
 * @see app/Http/Controllers/Admin/ProfileController.php:107
 * @route '/admin/system/login-record'
 */
        loginRecordsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: loginRecords.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    loginRecords.form = loginRecordsForm
const ProfileController = { info, updateInfo, updatePassword, uploadAvatar, loginRecords }

export default ProfileController