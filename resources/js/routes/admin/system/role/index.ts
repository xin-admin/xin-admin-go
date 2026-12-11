import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/system/role',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RoleController::index
 * @see app/Http/Controllers/Admin/RoleController.php:21
 * @route '/admin/system/role'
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
* @see \App\Http\Controllers\Admin\RoleController::store
 * @see app/Http/Controllers/Admin/RoleController.php:43
 * @route '/admin/system/role'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/system/role',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::store
 * @see app/Http/Controllers/Admin/RoleController.php:43
 * @route '/admin/system/role'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::store
 * @see app/Http/Controllers/Admin/RoleController.php:43
 * @route '/admin/system/role'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::store
 * @see app/Http/Controllers/Admin/RoleController.php:43
 * @route '/admin/system/role'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::store
 * @see app/Http/Controllers/Admin/RoleController.php:43
 * @route '/admin/system/role'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
export const permissionTree = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: permissionTree.url(options),
    method: 'get',
})

permissionTree.definition = {
    methods: ["get","head"],
    url: '/admin/system/role/permission-tree',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
permissionTree.url = (options?: RouteQueryOptions) => {
    return permissionTree.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
permissionTree.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: permissionTree.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
permissionTree.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: permissionTree.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
    const permissionTreeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: permissionTree.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
        permissionTreeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: permissionTree.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RoleController::permissionTree
 * @see app/Http/Controllers/Admin/RoleController.php:127
 * @route '/admin/system/role/permission-tree'
 */
        permissionTreeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: permissionTree.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    permissionTree.form = permissionTreeForm
/**
* @see \App\Http\Controllers\Admin\RoleController::setPermissions
 * @see app/Http/Controllers/Admin/RoleController.php:137
 * @route '/admin/system/role/set-permissions'
 */
export const setPermissions = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: setPermissions.url(options),
    method: 'post',
})

setPermissions.definition = {
    methods: ["post"],
    url: '/admin/system/role/set-permissions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::setPermissions
 * @see app/Http/Controllers/Admin/RoleController.php:137
 * @route '/admin/system/role/set-permissions'
 */
setPermissions.url = (options?: RouteQueryOptions) => {
    return setPermissions.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::setPermissions
 * @see app/Http/Controllers/Admin/RoleController.php:137
 * @route '/admin/system/role/set-permissions'
 */
setPermissions.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: setPermissions.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::setPermissions
 * @see app/Http/Controllers/Admin/RoleController.php:137
 * @route '/admin/system/role/set-permissions'
 */
    const setPermissionsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: setPermissions.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::setPermissions
 * @see app/Http/Controllers/Admin/RoleController.php:137
 * @route '/admin/system/role/set-permissions'
 */
        setPermissionsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: setPermissions.url(options),
            method: 'post',
        })
    
    setPermissions.form = setPermissionsForm
/**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
export const users = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: users.url(args, options),
    method: 'get',
})

users.definition = {
    methods: ["get","head"],
    url: '/admin/system/role/users/{role}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
users.url = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { role: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    role: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        role: args.role,
                }

    return users.definition.url
            .replace('{role}', parsedArgs.role.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
users.get = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: users.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
users.head = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: users.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
    const usersForm = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: users.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
        usersForm.get = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: users.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RoleController::users
 * @see app/Http/Controllers/Admin/RoleController.php:91
 * @route '/admin/system/role/users/{role}'
 */
        usersForm.head = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\RoleController::toggleStatus
 * @see app/Http/Controllers/Admin/RoleController.php:111
 * @route '/admin/system/role/status/{role}'
 */
export const toggleStatus = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: toggleStatus.url(args, options),
    method: 'put',
})

toggleStatus.definition = {
    methods: ["put"],
    url: '/admin/system/role/status/{role}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::toggleStatus
 * @see app/Http/Controllers/Admin/RoleController.php:111
 * @route '/admin/system/role/status/{role}'
 */
toggleStatus.url = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { role: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    role: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        role: args.role,
                }

    return toggleStatus.definition.url
            .replace('{role}', parsedArgs.role.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::toggleStatus
 * @see app/Http/Controllers/Admin/RoleController.php:111
 * @route '/admin/system/role/status/{role}'
 */
toggleStatus.put = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: toggleStatus.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::toggleStatus
 * @see app/Http/Controllers/Admin/RoleController.php:111
 * @route '/admin/system/role/status/{role}'
 */
    const toggleStatusForm = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::toggleStatus
 * @see app/Http/Controllers/Admin/RoleController.php:111
 * @route '/admin/system/role/status/{role}'
 */
        toggleStatusForm.put = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleStatus.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    toggleStatus.form = toggleStatusForm
/**
* @see \App\Http\Controllers\Admin\RoleController::update
 * @see app/Http/Controllers/Admin/RoleController.php:56
 * @route '/admin/system/role/{role}'
 */
export const update = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/system/role/{role}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::update
 * @see app/Http/Controllers/Admin/RoleController.php:56
 * @route '/admin/system/role/{role}'
 */
update.url = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { role: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    role: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        role: args.role,
                }

    return update.definition.url
            .replace('{role}', parsedArgs.role.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::update
 * @see app/Http/Controllers/Admin/RoleController.php:56
 * @route '/admin/system/role/{role}'
 */
update.put = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::update
 * @see app/Http/Controllers/Admin/RoleController.php:56
 * @route '/admin/system/role/{role}'
 */
    const updateForm = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::update
 * @see app/Http/Controllers/Admin/RoleController.php:56
 * @route '/admin/system/role/{role}'
 */
        updateForm.put = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\RoleController::destroy
 * @see app/Http/Controllers/Admin/RoleController.php:70
 * @route '/admin/system/role/{role}'
 */
export const destroy = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/system/role/{role}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\RoleController::destroy
 * @see app/Http/Controllers/Admin/RoleController.php:70
 * @route '/admin/system/role/{role}'
 */
destroy.url = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { role: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    role: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        role: args.role,
                }

    return destroy.definition.url
            .replace('{role}', parsedArgs.role.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoleController::destroy
 * @see app/Http/Controllers/Admin/RoleController.php:70
 * @route '/admin/system/role/{role}'
 */
destroy.delete = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\RoleController::destroy
 * @see app/Http/Controllers/Admin/RoleController.php:70
 * @route '/admin/system/role/{role}'
 */
    const destroyForm = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RoleController::destroy
 * @see app/Http/Controllers/Admin/RoleController.php:70
 * @route '/admin/system/role/{role}'
 */
        destroyForm.delete = (args: { role: string | number } | [role: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const role = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
permissionTree: Object.assign(permissionTree, permissionTree),
setPermissions: Object.assign(setPermissions, setPermissions),
users: Object.assign(users, users),
toggleStatus: Object.assign(toggleStatus, toggleStatus),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default role