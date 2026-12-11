import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
export const latest = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: latest.url(options),
    method: 'get',
})

latest.definition = {
    methods: ["get","head"],
    url: '/admin/system/notice/latest',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
latest.url = (options?: RouteQueryOptions) => {
    return latest.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
latest.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: latest.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
latest.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: latest.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
    const latestForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: latest.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
        latestForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: latest.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\NoticeController::latest
 * @see app/Http/Controllers/Admin/NoticeController.php:59
 * @route '/admin/system/notice/latest'
 */
        latestForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: latest.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    latest.form = latestForm
/**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/notice',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\NoticeController::index
 * @see app/Http/Controllers/Admin/NoticeController.php:34
 * @route '/admin/system/notice'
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
* @see \App\Http\Controllers\Admin\NoticeController::store
 * @see app/Http/Controllers/Admin/NoticeController.php:86
 * @route '/admin/system/notice'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/notice',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::store
 * @see app/Http/Controllers/Admin/NoticeController.php:86
 * @route '/admin/system/notice'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::store
 * @see app/Http/Controllers/Admin/NoticeController.php:86
 * @route '/admin/system/notice'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::store
 * @see app/Http/Controllers/Admin/NoticeController.php:86
 * @route '/admin/system/notice'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::store
 * @see app/Http/Controllers/Admin/NoticeController.php:86
 * @route '/admin/system/notice'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\NoticeController::batchDestroy
 * @see app/Http/Controllers/Admin/NoticeController.php:166
 * @route '/admin/system/notice/batch'
 */
export const batchDestroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: batchDestroy.url(options),
    method: 'delete',
})

batchDestroy.definition = {
    methods: ["delete"],
    url: '/admin/system/notice/batch',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::batchDestroy
 * @see app/Http/Controllers/Admin/NoticeController.php:166
 * @route '/admin/system/notice/batch'
 */
batchDestroy.url = (options?: RouteQueryOptions) => {
    return batchDestroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::batchDestroy
 * @see app/Http/Controllers/Admin/NoticeController.php:166
 * @route '/admin/system/notice/batch'
 */
batchDestroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: batchDestroy.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::batchDestroy
 * @see app/Http/Controllers/Admin/NoticeController.php:166
 * @route '/admin/system/notice/batch'
 */
    const batchDestroyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: batchDestroy.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::batchDestroy
 * @see app/Http/Controllers/Admin/NoticeController.php:166
 * @route '/admin/system/notice/batch'
 */
        batchDestroyForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: batchDestroy.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    batchDestroy.form = batchDestroyForm
/**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
export const show = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/admin/system/notice/{notice}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
show.url = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { notice: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { notice: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    notice: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        notice: typeof args.notice === 'object'
                ? args.notice.id
                : args.notice,
                }

    return show.definition.url
            .replace('{notice}', parsedArgs.notice.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
show.get = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
show.head = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
    const showForm = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
        showForm.get = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\NoticeController::show
 * @see app/Http/Controllers/Admin/NoticeController.php:76
 * @route '/admin/system/notice/{notice}'
 */
        showForm.head = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Admin\NoticeController::update
 * @see app/Http/Controllers/Admin/NoticeController.php:113
 * @route '/admin/system/notice/{notice}'
 */
export const update = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/notice/{notice}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::update
 * @see app/Http/Controllers/Admin/NoticeController.php:113
 * @route '/admin/system/notice/{notice}'
 */
update.url = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { notice: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { notice: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    notice: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        notice: typeof args.notice === 'object'
                ? args.notice.id
                : args.notice,
                }

    return update.definition.url
            .replace('{notice}', parsedArgs.notice.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::update
 * @see app/Http/Controllers/Admin/NoticeController.php:113
 * @route '/admin/system/notice/{notice}'
 */
update.put = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::update
 * @see app/Http/Controllers/Admin/NoticeController.php:113
 * @route '/admin/system/notice/{notice}'
 */
    const updateForm = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::update
 * @see app/Http/Controllers/Admin/NoticeController.php:113
 * @route '/admin/system/notice/{notice}'
 */
        updateForm.put = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\NoticeController::destroy
 * @see app/Http/Controllers/Admin/NoticeController.php:146
 * @route '/admin/system/notice/{notice}'
 */
export const destroy = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/notice/{notice}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\NoticeController::destroy
 * @see app/Http/Controllers/Admin/NoticeController.php:146
 * @route '/admin/system/notice/{notice}'
 */
destroy.url = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { notice: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { notice: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    notice: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        notice: typeof args.notice === 'object'
                ? args.notice.id
                : args.notice,
                }

    return destroy.definition.url
            .replace('{notice}', parsedArgs.notice.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\NoticeController::destroy
 * @see app/Http/Controllers/Admin/NoticeController.php:146
 * @route '/admin/system/notice/{notice}'
 */
destroy.delete = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\NoticeController::destroy
 * @see app/Http/Controllers/Admin/NoticeController.php:146
 * @route '/admin/system/notice/{notice}'
 */
    const destroyForm = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\NoticeController::destroy
 * @see app/Http/Controllers/Admin/NoticeController.php:146
 * @route '/admin/system/notice/{notice}'
 */
        destroyForm.delete = (args: { notice: string | number | { id: string | number } } | [notice: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const notice = {
    latest: Object.assign(latest, latest),
index: Object.assign(index, index),
store: Object.assign(store, store),
batchDestroy: Object.assign(batchDestroy, batchDestroy),
show: Object.assign(show, show),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default notice