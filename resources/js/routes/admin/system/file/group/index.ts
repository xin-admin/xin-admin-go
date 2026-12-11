import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/file/group',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\FileGroupController::index
 * @see app/Http/Controllers/Admin/FileGroupController.php:17
 * @route '/admin/system/file/group'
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
* @see \App\Http\Controllers\Admin\FileGroupController::store
 * @see app/Http/Controllers/Admin/FileGroupController.php:43
 * @route '/admin/system/file/group'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/file/group',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\FileGroupController::store
 * @see app/Http/Controllers/Admin/FileGroupController.php:43
 * @route '/admin/system/file/group'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FileGroupController::store
 * @see app/Http/Controllers/Admin/FileGroupController.php:43
 * @route '/admin/system/file/group'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\FileGroupController::store
 * @see app/Http/Controllers/Admin/FileGroupController.php:43
 * @route '/admin/system/file/group'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FileGroupController::store
 * @see app/Http/Controllers/Admin/FileGroupController.php:43
 * @route '/admin/system/file/group'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\FileGroupController::update
 * @see app/Http/Controllers/Admin/FileGroupController.php:59
 * @route '/admin/system/file/group/{group}'
 */
export const update = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/file/group/{group}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\FileGroupController::update
 * @see app/Http/Controllers/Admin/FileGroupController.php:59
 * @route '/admin/system/file/group/{group}'
 */
update.url = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { group: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    group: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        group: args.group,
                }

    return update.definition.url
            .replace('{group}', parsedArgs.group.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FileGroupController::update
 * @see app/Http/Controllers/Admin/FileGroupController.php:59
 * @route '/admin/system/file/group/{group}'
 */
update.put = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\FileGroupController::update
 * @see app/Http/Controllers/Admin/FileGroupController.php:59
 * @route '/admin/system/file/group/{group}'
 */
    const updateForm = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FileGroupController::update
 * @see app/Http/Controllers/Admin/FileGroupController.php:59
 * @route '/admin/system/file/group/{group}'
 */
        updateForm.put = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\FileGroupController::destroy
 * @see app/Http/Controllers/Admin/FileGroupController.php:73
 * @route '/admin/system/file/group/{group}'
 */
export const destroy = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/file/group/{group}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\FileGroupController::destroy
 * @see app/Http/Controllers/Admin/FileGroupController.php:73
 * @route '/admin/system/file/group/{group}'
 */
destroy.url = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { group: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    group: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        group: args.group,
                }

    return destroy.definition.url
            .replace('{group}', parsedArgs.group.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\FileGroupController::destroy
 * @see app/Http/Controllers/Admin/FileGroupController.php:73
 * @route '/admin/system/file/group/{group}'
 */
destroy.delete = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\FileGroupController::destroy
 * @see app/Http/Controllers/Admin/FileGroupController.php:73
 * @route '/admin/system/file/group/{group}'
 */
    const destroyForm = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\FileGroupController::destroy
 * @see app/Http/Controllers/Admin/FileGroupController.php:73
 * @route '/admin/system/file/group/{group}'
 */
        destroyForm.delete = (args: { group: string | number } | [group: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const group = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default group