import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/dept',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\DeptController::index
 * @see app/Http/Controllers/Admin/DeptController.php:21
 * @route '/admin/system/dept'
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
* @see \App\Http\Controllers\Admin\DeptController::store
 * @see app/Http/Controllers/Admin/DeptController.php:37
 * @route '/admin/system/dept'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/dept',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\DeptController::store
 * @see app/Http/Controllers/Admin/DeptController.php:37
 * @route '/admin/system/dept'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DeptController::store
 * @see app/Http/Controllers/Admin/DeptController.php:37
 * @route '/admin/system/dept'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\DeptController::store
 * @see app/Http/Controllers/Admin/DeptController.php:37
 * @route '/admin/system/dept'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\DeptController::store
 * @see app/Http/Controllers/Admin/DeptController.php:37
 * @route '/admin/system/dept'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\DeptController::destroy
 * @see app/Http/Controllers/Admin/DeptController.php:64
 * @route '/admin/system/dept'
 */
export const destroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/dept',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\DeptController::destroy
 * @see app/Http/Controllers/Admin/DeptController.php:64
 * @route '/admin/system/dept'
 */
destroy.url = (options?: RouteQueryOptions) => {
    return destroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DeptController::destroy
 * @see app/Http/Controllers/Admin/DeptController.php:64
 * @route '/admin/system/dept'
 */
destroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\DeptController::destroy
 * @see app/Http/Controllers/Admin/DeptController.php:64
 * @route '/admin/system/dept'
 */
    const destroyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\DeptController::destroy
 * @see app/Http/Controllers/Admin/DeptController.php:64
 * @route '/admin/system/dept'
 */
        destroyForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
export const users = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: users.url(args, options),
    method: 'get',
})

users.definition = {
    methods: ["get","head"],
    url: '/admin/system/dept/users/{dept}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
users.url = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { dept: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    dept: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        dept: args.dept,
                }

    return users.definition.url
            .replace('{dept}', parsedArgs.dept.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
users.get = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: users.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
users.head = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: users.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
    const usersForm = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: users.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
        usersForm.get = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: users.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\DeptController::users
 * @see app/Http/Controllers/Admin/DeptController.php:92
 * @route '/admin/system/dept/users/{dept}'
 */
        usersForm.head = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: users.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    users.form = usersForm
/**
* @see \App\Http\Controllers\Admin\DeptController::update
 * @see app/Http/Controllers/Admin/DeptController.php:50
 * @route '/admin/system/dept/{dept}'
 */
export const update = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/dept/{dept}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\DeptController::update
 * @see app/Http/Controllers/Admin/DeptController.php:50
 * @route '/admin/system/dept/{dept}'
 */
update.url = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { dept: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    dept: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        dept: args.dept,
                }

    return update.definition.url
            .replace('{dept}', parsedArgs.dept.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DeptController::update
 * @see app/Http/Controllers/Admin/DeptController.php:50
 * @route '/admin/system/dept/{dept}'
 */
update.put = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\DeptController::update
 * @see app/Http/Controllers/Admin/DeptController.php:50
 * @route '/admin/system/dept/{dept}'
 */
    const updateForm = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\DeptController::update
 * @see app/Http/Controllers/Admin/DeptController.php:50
 * @route '/admin/system/dept/{dept}'
 */
        updateForm.put = (args: { dept: string | number } | [dept: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const dept = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
destroy: Object.assign(destroy, destroy),
users: Object.assign(users, users),
update: Object.assign(update, update),
}

export default dept