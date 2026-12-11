import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/member',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\MemberController::index
 * @see app/Http/Controllers/Admin/MemberController.php:34
 * @route '/admin/member'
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
* @see \App\Http\Controllers\Admin\MemberController::store
 * @see app/Http/Controllers/Admin/MemberController.php:64
 * @route '/admin/member'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/member',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\MemberController::store
 * @see app/Http/Controllers/Admin/MemberController.php:64
 * @route '/admin/member'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MemberController::store
 * @see app/Http/Controllers/Admin/MemberController.php:64
 * @route '/admin/member'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\MemberController::store
 * @see app/Http/Controllers/Admin/MemberController.php:64
 * @route '/admin/member'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\MemberController::store
 * @see app/Http/Controllers/Admin/MemberController.php:64
 * @route '/admin/member'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\MemberController::resetPassword
 * @see app/Http/Controllers/Admin/MemberController.php:130
 * @route '/admin/member/reset-password'
 */
export const resetPassword = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: resetPassword.url(options),
    method: 'put',
})

resetPassword.definition = {
    methods: ["put"],
    url: '/admin/member/reset-password',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\MemberController::resetPassword
 * @see app/Http/Controllers/Admin/MemberController.php:130
 * @route '/admin/member/reset-password'
 */
resetPassword.url = (options?: RouteQueryOptions) => {
    return resetPassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MemberController::resetPassword
 * @see app/Http/Controllers/Admin/MemberController.php:130
 * @route '/admin/member/reset-password'
 */
resetPassword.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: resetPassword.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\MemberController::resetPassword
 * @see app/Http/Controllers/Admin/MemberController.php:130
 * @route '/admin/member/reset-password'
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
* @see \App\Http\Controllers\Admin\MemberController::resetPassword
 * @see app/Http/Controllers/Admin/MemberController.php:130
 * @route '/admin/member/reset-password'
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
* @see \App\Http\Controllers\Admin\MemberController::disableTwoFactor
 * @see app/Http/Controllers/Admin/MemberController.php:147
 * @route '/admin/member/{user}/disable-two-factor'
 */
export const disableTwoFactor = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: disableTwoFactor.url(args, options),
    method: 'put',
})

disableTwoFactor.definition = {
    methods: ["put"],
    url: '/admin/member/{user}/disable-two-factor',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\MemberController::disableTwoFactor
 * @see app/Http/Controllers/Admin/MemberController.php:147
 * @route '/admin/member/{user}/disable-two-factor'
 */
disableTwoFactor.url = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return disableTwoFactor.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MemberController::disableTwoFactor
 * @see app/Http/Controllers/Admin/MemberController.php:147
 * @route '/admin/member/{user}/disable-two-factor'
 */
disableTwoFactor.put = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: disableTwoFactor.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\MemberController::disableTwoFactor
 * @see app/Http/Controllers/Admin/MemberController.php:147
 * @route '/admin/member/{user}/disable-two-factor'
 */
    const disableTwoFactorForm = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: disableTwoFactor.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\MemberController::disableTwoFactor
 * @see app/Http/Controllers/Admin/MemberController.php:147
 * @route '/admin/member/{user}/disable-two-factor'
 */
        disableTwoFactorForm.put = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: disableTwoFactor.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    disableTwoFactor.form = disableTwoFactorForm
/**
* @see \App\Http\Controllers\Admin\MemberController::update
 * @see app/Http/Controllers/Admin/MemberController.php:89
 * @route '/admin/member/{user}'
 */
export const update = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/member/{user}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\MemberController::update
 * @see app/Http/Controllers/Admin/MemberController.php:89
 * @route '/admin/member/{user}'
 */
update.url = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return update.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MemberController::update
 * @see app/Http/Controllers/Admin/MemberController.php:89
 * @route '/admin/member/{user}'
 */
update.put = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\MemberController::update
 * @see app/Http/Controllers/Admin/MemberController.php:89
 * @route '/admin/member/{user}'
 */
    const updateForm = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\MemberController::update
 * @see app/Http/Controllers/Admin/MemberController.php:89
 * @route '/admin/member/{user}'
 */
        updateForm.put = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\MemberController::destroy
 * @see app/Http/Controllers/Admin/MemberController.php:117
 * @route '/admin/member/{user}'
 */
export const destroy = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/member/{user}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\MemberController::destroy
 * @see app/Http/Controllers/Admin/MemberController.php:117
 * @route '/admin/member/{user}'
 */
destroy.url = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return destroy.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MemberController::destroy
 * @see app/Http/Controllers/Admin/MemberController.php:117
 * @route '/admin/member/{user}'
 */
destroy.delete = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\MemberController::destroy
 * @see app/Http/Controllers/Admin/MemberController.php:117
 * @route '/admin/member/{user}'
 */
    const destroyForm = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\MemberController::destroy
 * @see app/Http/Controllers/Admin/MemberController.php:117
 * @route '/admin/member/{user}'
 */
        destroyForm.delete = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const member = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
resetPassword: Object.assign(resetPassword, resetPassword),
disableTwoFactor: Object.assign(disableTwoFactor, disableTwoFactor),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default member