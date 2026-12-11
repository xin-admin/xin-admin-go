import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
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
/**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/file/list',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SysFileController::index
 * @see app/Http/Controllers/Admin/SysFileController.php:28
 * @route '/admin/system/file/list'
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
* @see \App\Http\Controllers\Admin\SysFileController::upload
 * @see app/Http/Controllers/Admin/SysFileController.php:54
 * @route '/admin/system/file/list/upload'
 */
export const upload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

upload.definition = {
    methods: ["post"],
    url: '/admin/system/file/list/upload',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::upload
 * @see app/Http/Controllers/Admin/SysFileController.php:54
 * @route '/admin/system/file/list/upload'
 */
upload.url = (options?: RouteQueryOptions) => {
    return upload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::upload
 * @see app/Http/Controllers/Admin/SysFileController.php:54
 * @route '/admin/system/file/list/upload'
 */
upload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::upload
 * @see app/Http/Controllers/Admin/SysFileController.php:54
 * @route '/admin/system/file/list/upload'
 */
    const uploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: upload.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::upload
 * @see app/Http/Controllers/Admin/SysFileController.php:54
 * @route '/admin/system/file/list/upload'
 */
        uploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: upload.url(options),
            method: 'post',
        })
    
    upload.form = uploadForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/admin/system/file/list/trashed',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\SysFileController::trashed
 * @see app/Http/Controllers/Admin/SysFileController.php:76
 * @route '/admin/system/file/list/trashed'
 */
        trashedForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    trashed.form = trashedForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::batchDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:98
 * @route '/admin/system/file/list/batch/delete'
 */
export const batchDestroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: batchDestroy.url(options),
    method: 'delete',
})

batchDestroy.definition = {
    methods: ["delete"],
    url: '/admin/system/file/list/batch/delete',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::batchDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:98
 * @route '/admin/system/file/list/batch/delete'
 */
batchDestroy.url = (options?: RouteQueryOptions) => {
    return batchDestroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::batchDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:98
 * @route '/admin/system/file/list/batch/delete'
 */
batchDestroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: batchDestroy.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::batchDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:98
 * @route '/admin/system/file/list/batch/delete'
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
* @see \App\Http\Controllers\Admin\SysFileController::batchDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:98
 * @route '/admin/system/file/list/batch/delete'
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
* @see \App\Http\Controllers\Admin\SysFileController::batchForceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:128
 * @route '/admin/system/file/list/batch/force-delete'
 */
export const batchForceDestroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: batchForceDestroy.url(options),
    method: 'delete',
})

batchForceDestroy.definition = {
    methods: ["delete"],
    url: '/admin/system/file/list/batch/force-delete',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::batchForceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:128
 * @route '/admin/system/file/list/batch/force-delete'
 */
batchForceDestroy.url = (options?: RouteQueryOptions) => {
    return batchForceDestroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::batchForceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:128
 * @route '/admin/system/file/list/batch/force-delete'
 */
batchForceDestroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: batchForceDestroy.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::batchForceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:128
 * @route '/admin/system/file/list/batch/force-delete'
 */
    const batchForceDestroyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: batchForceDestroy.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::batchForceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:128
 * @route '/admin/system/file/list/batch/force-delete'
 */
        batchForceDestroyForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: batchForceDestroy.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    batchForceDestroy.form = batchForceDestroyForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::batchRestore
 * @see app/Http/Controllers/Admin/SysFileController.php:158
 * @route '/admin/system/file/list/batch/restore'
 */
export const batchRestore = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: batchRestore.url(options),
    method: 'post',
})

batchRestore.definition = {
    methods: ["post"],
    url: '/admin/system/file/list/batch/restore',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::batchRestore
 * @see app/Http/Controllers/Admin/SysFileController.php:158
 * @route '/admin/system/file/list/batch/restore'
 */
batchRestore.url = (options?: RouteQueryOptions) => {
    return batchRestore.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::batchRestore
 * @see app/Http/Controllers/Admin/SysFileController.php:158
 * @route '/admin/system/file/list/batch/restore'
 */
batchRestore.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: batchRestore.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::batchRestore
 * @see app/Http/Controllers/Admin/SysFileController.php:158
 * @route '/admin/system/file/list/batch/restore'
 */
    const batchRestoreForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: batchRestore.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::batchRestore
 * @see app/Http/Controllers/Admin/SysFileController.php:158
 * @route '/admin/system/file/list/batch/restore'
 */
        batchRestoreForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: batchRestore.url(options),
            method: 'post',
        })
    
    batchRestore.form = batchRestoreForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::cleanTrashed
 * @see app/Http/Controllers/Admin/SysFileController.php:257
 * @route '/admin/system/file/list/clean/trashed'
 */
export const cleanTrashed = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: cleanTrashed.url(options),
    method: 'delete',
})

cleanTrashed.definition = {
    methods: ["delete"],
    url: '/admin/system/file/list/clean/trashed',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::cleanTrashed
 * @see app/Http/Controllers/Admin/SysFileController.php:257
 * @route '/admin/system/file/list/clean/trashed'
 */
cleanTrashed.url = (options?: RouteQueryOptions) => {
    return cleanTrashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::cleanTrashed
 * @see app/Http/Controllers/Admin/SysFileController.php:257
 * @route '/admin/system/file/list/clean/trashed'
 */
cleanTrashed.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: cleanTrashed.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::cleanTrashed
 * @see app/Http/Controllers/Admin/SysFileController.php:257
 * @route '/admin/system/file/list/clean/trashed'
 */
    const cleanTrashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cleanTrashed.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::cleanTrashed
 * @see app/Http/Controllers/Admin/SysFileController.php:257
 * @route '/admin/system/file/list/clean/trashed'
 */
        cleanTrashedForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cleanTrashed.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    cleanTrashed.form = cleanTrashedForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::copy
 * @see app/Http/Controllers/Admin/SysFileController.php:176
 * @route '/admin/system/file/list/copy'
 */
export const copy = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/admin/system/file/list/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::copy
 * @see app/Http/Controllers/Admin/SysFileController.php:176
 * @route '/admin/system/file/list/copy'
 */
copy.url = (options?: RouteQueryOptions) => {
    return copy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::copy
 * @see app/Http/Controllers/Admin/SysFileController.php:176
 * @route '/admin/system/file/list/copy'
 */
copy.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::copy
 * @see app/Http/Controllers/Admin/SysFileController.php:176
 * @route '/admin/system/file/list/copy'
 */
    const copyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: copy.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::copy
 * @see app/Http/Controllers/Admin/SysFileController.php:176
 * @route '/admin/system/file/list/copy'
 */
        copyForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: copy.url(options),
            method: 'post',
        })
    
    copy.form = copyForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::move
 * @see app/Http/Controllers/Admin/SysFileController.php:199
 * @route '/admin/system/file/list/move'
 */
export const move = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: move.url(options),
    method: 'post',
})

move.definition = {
    methods: ["post"],
    url: '/admin/system/file/list/move',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::move
 * @see app/Http/Controllers/Admin/SysFileController.php:199
 * @route '/admin/system/file/list/move'
 */
move.url = (options?: RouteQueryOptions) => {
    return move.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::move
 * @see app/Http/Controllers/Admin/SysFileController.php:199
 * @route '/admin/system/file/list/move'
 */
move.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: move.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::move
 * @see app/Http/Controllers/Admin/SysFileController.php:199
 * @route '/admin/system/file/list/move'
 */
    const moveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: move.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::move
 * @see app/Http/Controllers/Admin/SysFileController.php:199
 * @route '/admin/system/file/list/move'
 */
        moveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: move.url(options),
            method: 'post',
        })
    
    move.form = moveForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::forceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:116
 * @route '/admin/system/file/list/force-delete/{file}'
 */
export const forceDestroy = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

forceDestroy.definition = {
    methods: ["delete"],
    url: '/admin/system/file/list/force-delete/{file}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::forceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:116
 * @route '/admin/system/file/list/force-delete/{file}'
 */
forceDestroy.url = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return forceDestroy.definition.url
            .replace('{file}', parsedArgs.file.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::forceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:116
 * @route '/admin/system/file/list/force-delete/{file}'
 */
forceDestroy.delete = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::forceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:116
 * @route '/admin/system/file/list/force-delete/{file}'
 */
    const forceDestroyForm = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceDestroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::forceDestroy
 * @see app/Http/Controllers/Admin/SysFileController.php:116
 * @route '/admin/system/file/list/force-delete/{file}'
 */
        forceDestroyForm.delete = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceDestroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    forceDestroy.form = forceDestroyForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::restore
 * @see app/Http/Controllers/Admin/SysFileController.php:146
 * @route '/admin/system/file/list/restore/{file}'
 */
export const restore = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

restore.definition = {
    methods: ["post"],
    url: '/admin/system/file/list/restore/{file}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::restore
 * @see app/Http/Controllers/Admin/SysFileController.php:146
 * @route '/admin/system/file/list/restore/{file}'
 */
restore.url = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return restore.definition.url
            .replace('{file}', parsedArgs.file.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::restore
 * @see app/Http/Controllers/Admin/SysFileController.php:146
 * @route '/admin/system/file/list/restore/{file}'
 */
restore.post = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::restore
 * @see app/Http/Controllers/Admin/SysFileController.php:146
 * @route '/admin/system/file/list/restore/{file}'
 */
    const restoreForm = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::restore
 * @see app/Http/Controllers/Admin/SysFileController.php:146
 * @route '/admin/system/file/list/restore/{file}'
 */
        restoreForm.post = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: restore.url(args, options),
            method: 'post',
        })
    
    restore.form = restoreForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::rename
 * @see app/Http/Controllers/Admin/SysFileController.php:224
 * @route '/admin/system/file/list/rename/{file}'
 */
export const rename = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: rename.url(args, options),
    method: 'put',
})

rename.definition = {
    methods: ["put"],
    url: '/admin/system/file/list/rename/{file}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::rename
 * @see app/Http/Controllers/Admin/SysFileController.php:224
 * @route '/admin/system/file/list/rename/{file}'
 */
rename.url = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rename.definition.url
            .replace('{file}', parsedArgs.file.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::rename
 * @see app/Http/Controllers/Admin/SysFileController.php:224
 * @route '/admin/system/file/list/rename/{file}'
 */
rename.put = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: rename.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::rename
 * @see app/Http/Controllers/Admin/SysFileController.php:224
 * @route '/admin/system/file/list/rename/{file}'
 */
    const renameForm = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rename.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::rename
 * @see app/Http/Controllers/Admin/SysFileController.php:224
 * @route '/admin/system/file/list/rename/{file}'
 */
        renameForm.put = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rename.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    rename.form = renameForm
/**
* @see \App\Http\Controllers\Admin\SysFileController::destroy
 * @see app/Http/Controllers/Admin/SysFileController.php:86
 * @route '/admin/system/file/list/{file}'
 */
export const destroy = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/file/list/{file}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SysFileController::destroy
 * @see app/Http/Controllers/Admin/SysFileController.php:86
 * @route '/admin/system/file/list/{file}'
 */
destroy.url = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{file}', parsedArgs.file.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SysFileController::destroy
 * @see app/Http/Controllers/Admin/SysFileController.php:86
 * @route '/admin/system/file/list/{file}'
 */
destroy.delete = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\SysFileController::destroy
 * @see app/Http/Controllers/Admin/SysFileController.php:86
 * @route '/admin/system/file/list/{file}'
 */
    const destroyForm = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\SysFileController::destroy
 * @see app/Http/Controllers/Admin/SysFileController.php:86
 * @route '/admin/system/file/list/{file}'
 */
        destroyForm.delete = (args: { file: string | number } | [file: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const SysFileController = { download, index, upload, trashed, batchDestroy, batchForceDestroy, batchRestore, cleanTrashed, copy, move, forceDestroy, restore, rename, destroy }

export default SysFileController