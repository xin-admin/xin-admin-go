import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/config/items',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::index
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:18
 * @route '/admin/system/config/items'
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
* @see \App\Http\Controllers\Admin\SiteConfigItemController::store
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:38
 * @route '/admin/system/config/items'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/config/items',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::store
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:38
 * @route '/admin/system/config/items'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::store
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:38
 * @route '/admin/system/config/items'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::store
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:38
 * @route '/admin/system/config/items'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::store
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:38
 * @route '/admin/system/config/items'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::save
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:84
 * @route '/admin/system/config/items/save'
 */
export const save = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: save.url(options),
    method: 'put',
})

save.definition = {
    methods: ["put"],
    url: '/admin/system/config/items/save',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::save
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:84
 * @route '/admin/system/config/items/save'
 */
save.url = (options?: RouteQueryOptions) => {
    return save.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::save
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:84
 * @route '/admin/system/config/items/save'
 */
save.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: save.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::save
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:84
 * @route '/admin/system/config/items/save'
 */
    const saveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: save.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::save
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:84
 * @route '/admin/system/config/items/save'
 */
        saveForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: save.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    save.form = saveForm
/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::refreshCache
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:104
 * @route '/admin/system/config/items/refresh-cache'
 */
export const refreshCache = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: refreshCache.url(options),
    method: 'post',
})

refreshCache.definition = {
    methods: ["post"],
    url: '/admin/system/config/items/refresh-cache',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::refreshCache
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:104
 * @route '/admin/system/config/items/refresh-cache'
 */
refreshCache.url = (options?: RouteQueryOptions) => {
    return refreshCache.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::refreshCache
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:104
 * @route '/admin/system/config/items/refresh-cache'
 */
refreshCache.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: refreshCache.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::refreshCache
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:104
 * @route '/admin/system/config/items/refresh-cache'
 */
    const refreshCacheForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: refreshCache.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::refreshCache
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:104
 * @route '/admin/system/config/items/refresh-cache'
 */
        refreshCacheForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: refreshCache.url(options),
            method: 'post',
        })
    
    refreshCache.form = refreshCacheForm
/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::update
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:55
 * @route '/admin/system/config/items/{item}'
 */
export const update = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/config/items/{item}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::update
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:55
 * @route '/admin/system/config/items/{item}'
 */
update.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    item: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        item: args.item,
                }

    return update.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::update
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:55
 * @route '/admin/system/config/items/{item}'
 */
update.put = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::update
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:55
 * @route '/admin/system/config/items/{item}'
 */
    const updateForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::update
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:55
 * @route '/admin/system/config/items/{item}'
 */
        updateForm.put = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\SiteConfigItemController::destroy
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:70
 * @route '/admin/system/config/items/{item}'
 */
export const destroy = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/config/items/{item}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::destroy
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:70
 * @route '/admin/system/config/items/{item}'
 */
destroy.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    item: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        item: args.item,
                }

    return destroy.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::destroy
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:70
 * @route '/admin/system/config/items/{item}'
 */
destroy.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::destroy
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:70
 * @route '/admin/system/config/items/{item}'
 */
    const destroyForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigItemController::destroy
 * @see app/Http/Controllers/Admin/SiteConfigItemController.php:70
 * @route '/admin/system/config/items/{item}'
 */
        destroyForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const items = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
save: Object.assign(save, save),
refreshCache: Object.assign(refreshCache, refreshCache),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default items