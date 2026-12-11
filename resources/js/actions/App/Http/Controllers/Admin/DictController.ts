import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
export const all = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: all.url(options),
    method: 'get',
})

all.definition = {
    methods: ["get","head"],
    url: '/admin/system/dict/list/all',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
all.url = (options?: RouteQueryOptions) => {
    return all.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
all.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: all.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
all.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: all.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
    const allForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: all.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
        allForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: all.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\DictController::all
 * @see app/Http/Controllers/Admin/DictController.php:83
 * @route '/admin/system/dict/list/all'
 */
        allForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: all.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    all.form = allForm
/**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/dict/list',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\DictController::index
 * @see app/Http/Controllers/Admin/DictController.php:19
 * @route '/admin/system/dict/list'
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
* @see \App\Http\Controllers\Admin\DictController::store
 * @see app/Http/Controllers/Admin/DictController.php:36
 * @route '/admin/system/dict/list'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/dict/list',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\DictController::store
 * @see app/Http/Controllers/Admin/DictController.php:36
 * @route '/admin/system/dict/list'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DictController::store
 * @see app/Http/Controllers/Admin/DictController.php:36
 * @route '/admin/system/dict/list'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\DictController::store
 * @see app/Http/Controllers/Admin/DictController.php:36
 * @route '/admin/system/dict/list'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\DictController::store
 * @see app/Http/Controllers/Admin/DictController.php:36
 * @route '/admin/system/dict/list'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\DictController::update
 * @see app/Http/Controllers/Admin/DictController.php:49
 * @route '/admin/system/dict/list/{dict}'
 */
export const update = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/dict/list/{dict}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\DictController::update
 * @see app/Http/Controllers/Admin/DictController.php:49
 * @route '/admin/system/dict/list/{dict}'
 */
update.url = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { dict: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    dict: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        dict: args.dict,
                }

    return update.definition.url
            .replace('{dict}', parsedArgs.dict.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DictController::update
 * @see app/Http/Controllers/Admin/DictController.php:49
 * @route '/admin/system/dict/list/{dict}'
 */
update.put = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\DictController::update
 * @see app/Http/Controllers/Admin/DictController.php:49
 * @route '/admin/system/dict/list/{dict}'
 */
    const updateForm = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\DictController::update
 * @see app/Http/Controllers/Admin/DictController.php:49
 * @route '/admin/system/dict/list/{dict}'
 */
        updateForm.put = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\DictController::destroy
 * @see app/Http/Controllers/Admin/DictController.php:63
 * @route '/admin/system/dict/list/{dict}'
 */
export const destroy = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/dict/list/{dict}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\DictController::destroy
 * @see app/Http/Controllers/Admin/DictController.php:63
 * @route '/admin/system/dict/list/{dict}'
 */
destroy.url = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { dict: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    dict: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        dict: args.dict,
                }

    return destroy.definition.url
            .replace('{dict}', parsedArgs.dict.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\DictController::destroy
 * @see app/Http/Controllers/Admin/DictController.php:63
 * @route '/admin/system/dict/list/{dict}'
 */
destroy.delete = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\DictController::destroy
 * @see app/Http/Controllers/Admin/DictController.php:63
 * @route '/admin/system/dict/list/{dict}'
 */
    const destroyForm = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\DictController::destroy
 * @see app/Http/Controllers/Admin/DictController.php:63
 * @route '/admin/system/dict/list/{dict}'
 */
        destroyForm.delete = (args: { dict: string | number } | [dict: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const DictController = { all, index, store, update, destroy }

export default DictController