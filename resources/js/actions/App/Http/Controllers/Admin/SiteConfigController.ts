import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/site-config',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SiteConfigController::index
 * @see app/Http/Controllers/Admin/SiteConfigController.php:14
 * @route '/admin/site-config'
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
const SiteConfigController = { index }

export default SiteConfigController