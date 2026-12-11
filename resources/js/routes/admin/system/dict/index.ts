import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
import list from './list'
import item from './item'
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
const dict = {
    all: Object.assign(all, all),
list: Object.assign(list, list),
item: Object.assign(item, item),
}

export default dict