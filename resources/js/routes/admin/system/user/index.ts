import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/user',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\AdminUserController::index
 * @see app/Http/Controllers/Admin/AdminUserController.php:23
 * @route '/admin/system/user'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Admin\AdminUserController::store
 * @see app/Http/Controllers/Admin/AdminUserController.php:47
 * @route '/admin/system/user'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/user',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::store
 * @see app/Http/Controllers/Admin/AdminUserController.php:47
 * @route '/admin/system/user'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::store
 * @see app/Http/Controllers/Admin/AdminUserController.php:47
 * @route '/admin/system/user'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::store
 * @see app/Http/Controllers/Admin/AdminUserController.php:47
 * @route '/admin/system/user'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::store
 * @see app/Http/Controllers/Admin/AdminUserController.php:47
 * @route '/admin/system/user'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\AdminUserController::resetPassword
 * @see app/Http/Controllers/Admin/AdminUserController.php:104
 * @route '/admin/system/user/reset-password'
 */
export const resetPassword = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: resetPassword.url(options),
    method: 'put',
})

resetPassword.definition = {
    methods: ["put"],
    url: '/admin/system/user/reset-password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::resetPassword
 * @see app/Http/Controllers/Admin/AdminUserController.php:104
 * @route '/admin/system/user/reset-password'
 */
resetPassword.url = (options?: RouteQueryOptions) => {
    return resetPassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::resetPassword
 * @see app/Http/Controllers/Admin/AdminUserController.php:104
 * @route '/admin/system/user/reset-password'
 */
resetPassword.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: resetPassword.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::resetPassword
 * @see app/Http/Controllers/Admin/AdminUserController.php:104
 * @route '/admin/system/user/reset-password'
 */
    const resetPasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resetPassword.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::resetPassword
 * @see app/Http/Controllers/Admin/AdminUserController.php:104
 * @route '/admin/system/user/reset-password'
 */
        resetPasswordForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resetPassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    resetPassword.form = resetPasswordForm
/**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
export const roles = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: roles.url(options),
    method: 'get',
})

roles.definition = {
    methods: ["get","head"],
    url: '/admin/system/user/role',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
roles.url = (options?: RouteQueryOptions) => {
    return roles.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
roles.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: roles.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
roles.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: roles.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
    const rolesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: roles.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
        rolesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: roles.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\AdminUserController::roles
 * @see app/Http/Controllers/Admin/AdminUserController.php:120
 * @route '/admin/system/user/role'
 */
        rolesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: roles.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    roles.form = rolesForm
/**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
export const depts = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: depts.url(options),
    method: 'get',
})

depts.definition = {
    methods: ["get","head"],
    url: '/admin/system/user/dept',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
depts.url = (options?: RouteQueryOptions) => {
    return depts.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
depts.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: depts.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
depts.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: depts.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
    const deptsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: depts.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
        deptsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: depts.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\AdminUserController::depts
 * @see app/Http/Controllers/Admin/AdminUserController.php:140
 * @route '/admin/system/user/dept'
 */
        deptsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: depts.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    depts.form = deptsForm
/**
* @see \App\Http\Controllers\Admin\AdminUserController::update
 * @see app/Http/Controllers/Admin/AdminUserController.php:65
 * @route '/admin/system/user/{admin}'
 */
export const update = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/user/{admin}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::update
 * @see app/Http/Controllers/Admin/AdminUserController.php:65
 * @route '/admin/system/user/{admin}'
 */
update.url = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { admin: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    admin: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        admin: args.admin,
                }

    return update.definition.url
            .replace('{admin}', parsedArgs.admin.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::update
 * @see app/Http/Controllers/Admin/AdminUserController.php:65
 * @route '/admin/system/user/{admin}'
 */
update.put = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::update
 * @see app/Http/Controllers/Admin/AdminUserController.php:65
 * @route '/admin/system/user/{admin}'
 */
    const updateForm = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::update
 * @see app/Http/Controllers/Admin/AdminUserController.php:65
 * @route '/admin/system/user/{admin}'
 */
        updateForm.put = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Admin\AdminUserController::destroy
 * @see app/Http/Controllers/Admin/AdminUserController.php:84
 * @route '/admin/system/user/{admin}'
 */
export const destroy = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/user/{admin}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\AdminUserController::destroy
 * @see app/Http/Controllers/Admin/AdminUserController.php:84
 * @route '/admin/system/user/{admin}'
 */
destroy.url = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { admin: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    admin: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        admin: args.admin,
                }

    return destroy.definition.url
            .replace('{admin}', parsedArgs.admin.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminUserController::destroy
 * @see app/Http/Controllers/Admin/AdminUserController.php:84
 * @route '/admin/system/user/{admin}'
 */
destroy.delete = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\AdminUserController::destroy
 * @see app/Http/Controllers/Admin/AdminUserController.php:84
 * @route '/admin/system/user/{admin}'
 */
    const destroyForm = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AdminUserController::destroy
 * @see app/Http/Controllers/Admin/AdminUserController.php:84
 * @route '/admin/system/user/{admin}'
 */
        destroyForm.delete = (args: { admin: string | number } | [admin: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const user = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
resetPassword: Object.assign(resetPassword, resetPassword),
roles: Object.assign(roles, roles),
depts: Object.assign(depts, depts),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default user