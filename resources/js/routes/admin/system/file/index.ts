import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import group from './group'
import list from './list'
/**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
export const download = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ["get","head"],
    url: '/admin/system/file/list/download/{file}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
download.url = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { file: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    file: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        file: args.file,
                }

    return download.definition.url
            .replace('{file}', parsedArgs.file.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
download.get = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
download.head = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: download.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
    const downloadForm = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: download.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
        downloadForm.get = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SysFileController::download
 * @see app/Http/Controllers/Admin/SysFileController.php:245
 * @route '/admin/system/file/list/download/{file}'
 */
        downloadForm.head = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    download.form = downloadForm
const file = {
    download: Object.assign(download, download),
group: Object.assign(group, group),
list: Object.assign(list, list),
}

export default file