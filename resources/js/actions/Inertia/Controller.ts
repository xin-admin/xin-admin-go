import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
const Controller980bb49ee7ae63891f1d891d2fbcf1c9 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller980bb49ee7ae63891f1d891d2fbcf1c9.url(options),
    method: 'get',
})

Controller980bb49ee7ae63891f1d891d2fbcf1c9.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
Controller980bb49ee7ae63891f1d891d2fbcf1c9.url = (options?: RouteQueryOptions) => {
    return Controller980bb49ee7ae63891f1d891d2fbcf1c9.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
Controller980bb49ee7ae63891f1d891d2fbcf1c9.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller980bb49ee7ae63891f1d891d2fbcf1c9.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
Controller980bb49ee7ae63891f1d891d2fbcf1c9.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller980bb49ee7ae63891f1d891d2fbcf1c9.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
    const Controller980bb49ee7ae63891f1d891d2fbcf1c9Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller980bb49ee7ae63891f1d891d2fbcf1c9.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
        Controller980bb49ee7ae63891f1d891d2fbcf1c9Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller980bb49ee7ae63891f1d891d2fbcf1c9.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/'
 */
        Controller980bb49ee7ae63891f1d891d2fbcf1c9Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller980bb49ee7ae63891f1d891d2fbcf1c9.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller980bb49ee7ae63891f1d891d2fbcf1c9.form = Controller980bb49ee7ae63891f1d891d2fbcf1c9Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
const Controller42a740574ecbfbac32f8cc353fc32db9 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
    method: 'get',
})

Controller42a740574ecbfbac32f8cc353fc32db9.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
Controller42a740574ecbfbac32f8cc353fc32db9.url = (options?: RouteQueryOptions) => {
    return Controller42a740574ecbfbac32f8cc353fc32db9.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
Controller42a740574ecbfbac32f8cc353fc32db9.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
Controller42a740574ecbfbac32f8cc353fc32db9.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
    const Controller42a740574ecbfbac32f8cc353fc32db9Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
        Controller42a740574ecbfbac32f8cc353fc32db9Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
        Controller42a740574ecbfbac32f8cc353fc32db9Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller42a740574ecbfbac32f8cc353fc32db9.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller42a740574ecbfbac32f8cc353fc32db9.form = Controller42a740574ecbfbac32f8cc353fc32db9Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
const Controllere19ee86e9cf603ce1a59a1ec5d21dec5 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
    method: 'get',
})

Controllere19ee86e9cf603ce1a59a1ec5d21dec5.definition = {
    methods: ["get","head"],
    url: '/settings/appearance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url = (options?: RouteQueryOptions) => {
    return Controllere19ee86e9cf603ce1a59a1ec5d21dec5.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
Controllere19ee86e9cf603ce1a59a1ec5d21dec5.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
Controllere19ee86e9cf603ce1a59a1ec5d21dec5.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
    const Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
        Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
        Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllere19ee86e9cf603ce1a59a1ec5d21dec5.form = Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
const Controller750aeb224105761400ee952169bd178c = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller750aeb224105761400ee952169bd178c.url(options),
    method: 'get',
})

Controller750aeb224105761400ee952169bd178c.definition = {
    methods: ["get","head"],
    url: '/admin/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
Controller750aeb224105761400ee952169bd178c.url = (options?: RouteQueryOptions) => {
    return Controller750aeb224105761400ee952169bd178c.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
Controller750aeb224105761400ee952169bd178c.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller750aeb224105761400ee952169bd178c.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
Controller750aeb224105761400ee952169bd178c.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller750aeb224105761400ee952169bd178c.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
    const Controller750aeb224105761400ee952169bd178cForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller750aeb224105761400ee952169bd178c.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
        Controller750aeb224105761400ee952169bd178cForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller750aeb224105761400ee952169bd178c.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dashboard'
 */
        Controller750aeb224105761400ee952169bd178cForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller750aeb224105761400ee952169bd178c.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller750aeb224105761400ee952169bd178c.form = Controller750aeb224105761400ee952169bd178cForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
const Controller2b603298152ec5dd9b14768a8a90e70d = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller2b603298152ec5dd9b14768a8a90e70d.url(options),
    method: 'get',
})

Controller2b603298152ec5dd9b14768a8a90e70d.definition = {
    methods: ["get","head"],
    url: '/admin/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
Controller2b603298152ec5dd9b14768a8a90e70d.url = (options?: RouteQueryOptions) => {
    return Controller2b603298152ec5dd9b14768a8a90e70d.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
Controller2b603298152ec5dd9b14768a8a90e70d.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller2b603298152ec5dd9b14768a8a90e70d.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
Controller2b603298152ec5dd9b14768a8a90e70d.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller2b603298152ec5dd9b14768a8a90e70d.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
    const Controller2b603298152ec5dd9b14768a8a90e70dForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller2b603298152ec5dd9b14768a8a90e70d.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
        Controller2b603298152ec5dd9b14768a8a90e70dForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller2b603298152ec5dd9b14768a8a90e70d.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/profile'
 */
        Controller2b603298152ec5dd9b14768a8a90e70dForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller2b603298152ec5dd9b14768a8a90e70d.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller2b603298152ec5dd9b14768a8a90e70d.form = Controller2b603298152ec5dd9b14768a8a90e70dForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
const Controller0671f63d4fbcf6ebcd5dfa1c3b284227 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url(options),
    method: 'get',
})

Controller0671f63d4fbcf6ebcd5dfa1c3b284227.definition = {
    methods: ["get","head"],
    url: '/admin/demo/components',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url = (options?: RouteQueryOptions) => {
    return Controller0671f63d4fbcf6ebcd5dfa1c3b284227.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
Controller0671f63d4fbcf6ebcd5dfa1c3b284227.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
Controller0671f63d4fbcf6ebcd5dfa1c3b284227.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
    const Controller0671f63d4fbcf6ebcd5dfa1c3b284227Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
        Controller0671f63d4fbcf6ebcd5dfa1c3b284227Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/demo/components'
 */
        Controller0671f63d4fbcf6ebcd5dfa1c3b284227Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller0671f63d4fbcf6ebcd5dfa1c3b284227.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller0671f63d4fbcf6ebcd5dfa1c3b284227.form = Controller0671f63d4fbcf6ebcd5dfa1c3b284227Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
const Controller5aced3722abd3042ba1acf3412209c22 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller5aced3722abd3042ba1acf3412209c22.url(options),
    method: 'get',
})

Controller5aced3722abd3042ba1acf3412209c22.definition = {
    methods: ["get","head"],
    url: '/admin/members',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
Controller5aced3722abd3042ba1acf3412209c22.url = (options?: RouteQueryOptions) => {
    return Controller5aced3722abd3042ba1acf3412209c22.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
Controller5aced3722abd3042ba1acf3412209c22.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller5aced3722abd3042ba1acf3412209c22.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
Controller5aced3722abd3042ba1acf3412209c22.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller5aced3722abd3042ba1acf3412209c22.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
    const Controller5aced3722abd3042ba1acf3412209c22Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller5aced3722abd3042ba1acf3412209c22.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
        Controller5aced3722abd3042ba1acf3412209c22Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller5aced3722abd3042ba1acf3412209c22.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/members'
 */
        Controller5aced3722abd3042ba1acf3412209c22Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller5aced3722abd3042ba1acf3412209c22.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller5aced3722abd3042ba1acf3412209c22.form = Controller5aced3722abd3042ba1acf3412209c22Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
const Controllerde7b92f5d57ab3be25571f27f05793f8 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerde7b92f5d57ab3be25571f27f05793f8.url(options),
    method: 'get',
})

Controllerde7b92f5d57ab3be25571f27f05793f8.definition = {
    methods: ["get","head"],
    url: '/admin/users',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
Controllerde7b92f5d57ab3be25571f27f05793f8.url = (options?: RouteQueryOptions) => {
    return Controllerde7b92f5d57ab3be25571f27f05793f8.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
Controllerde7b92f5d57ab3be25571f27f05793f8.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerde7b92f5d57ab3be25571f27f05793f8.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
Controllerde7b92f5d57ab3be25571f27f05793f8.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllerde7b92f5d57ab3be25571f27f05793f8.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
    const Controllerde7b92f5d57ab3be25571f27f05793f8Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllerde7b92f5d57ab3be25571f27f05793f8.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
        Controllerde7b92f5d57ab3be25571f27f05793f8Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerde7b92f5d57ab3be25571f27f05793f8.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/users'
 */
        Controllerde7b92f5d57ab3be25571f27f05793f8Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerde7b92f5d57ab3be25571f27f05793f8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllerde7b92f5d57ab3be25571f27f05793f8.form = Controllerde7b92f5d57ab3be25571f27f05793f8Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
const Controllerbcbb28436ce745a703a80049dd699d7a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerbcbb28436ce745a703a80049dd699d7a.url(options),
    method: 'get',
})

Controllerbcbb28436ce745a703a80049dd699d7a.definition = {
    methods: ["get","head"],
    url: '/admin/depts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
Controllerbcbb28436ce745a703a80049dd699d7a.url = (options?: RouteQueryOptions) => {
    return Controllerbcbb28436ce745a703a80049dd699d7a.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
Controllerbcbb28436ce745a703a80049dd699d7a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerbcbb28436ce745a703a80049dd699d7a.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
Controllerbcbb28436ce745a703a80049dd699d7a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllerbcbb28436ce745a703a80049dd699d7a.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
    const Controllerbcbb28436ce745a703a80049dd699d7aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllerbcbb28436ce745a703a80049dd699d7a.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
        Controllerbcbb28436ce745a703a80049dd699d7aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerbcbb28436ce745a703a80049dd699d7a.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/depts'
 */
        Controllerbcbb28436ce745a703a80049dd699d7aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerbcbb28436ce745a703a80049dd699d7a.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllerbcbb28436ce745a703a80049dd699d7a.form = Controllerbcbb28436ce745a703a80049dd699d7aForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
const Controller73a8e8c582c88c585c07959a90a79a61 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller73a8e8c582c88c585c07959a90a79a61.url(options),
    method: 'get',
})

Controller73a8e8c582c88c585c07959a90a79a61.definition = {
    methods: ["get","head"],
    url: '/admin/roles',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
Controller73a8e8c582c88c585c07959a90a79a61.url = (options?: RouteQueryOptions) => {
    return Controller73a8e8c582c88c585c07959a90a79a61.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
Controller73a8e8c582c88c585c07959a90a79a61.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller73a8e8c582c88c585c07959a90a79a61.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
Controller73a8e8c582c88c585c07959a90a79a61.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller73a8e8c582c88c585c07959a90a79a61.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
    const Controller73a8e8c582c88c585c07959a90a79a61Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller73a8e8c582c88c585c07959a90a79a61.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
        Controller73a8e8c582c88c585c07959a90a79a61Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller73a8e8c582c88c585c07959a90a79a61.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/roles'
 */
        Controller73a8e8c582c88c585c07959a90a79a61Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller73a8e8c582c88c585c07959a90a79a61.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller73a8e8c582c88c585c07959a90a79a61.form = Controller73a8e8c582c88c585c07959a90a79a61Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
const Controllera5e952e879a279ceb9e82984c2d97753 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllera5e952e879a279ceb9e82984c2d97753.url(options),
    method: 'get',
})

Controllera5e952e879a279ceb9e82984c2d97753.definition = {
    methods: ["get","head"],
    url: '/admin/dicts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
Controllera5e952e879a279ceb9e82984c2d97753.url = (options?: RouteQueryOptions) => {
    return Controllera5e952e879a279ceb9e82984c2d97753.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
Controllera5e952e879a279ceb9e82984c2d97753.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllera5e952e879a279ceb9e82984c2d97753.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
Controllera5e952e879a279ceb9e82984c2d97753.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllera5e952e879a279ceb9e82984c2d97753.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
    const Controllera5e952e879a279ceb9e82984c2d97753Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllera5e952e879a279ceb9e82984c2d97753.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
        Controllera5e952e879a279ceb9e82984c2d97753Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllera5e952e879a279ceb9e82984c2d97753.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/dicts'
 */
        Controllera5e952e879a279ceb9e82984c2d97753Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllera5e952e879a279ceb9e82984c2d97753.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllera5e952e879a279ceb9e82984c2d97753.form = Controllera5e952e879a279ceb9e82984c2d97753Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
const Controller6d67c3e7c0b5e2f2c5fac3d11662af78 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url(options),
    method: 'get',
})

Controller6d67c3e7c0b5e2f2c5fac3d11662af78.definition = {
    methods: ["get","head"],
    url: '/admin/files',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url = (options?: RouteQueryOptions) => {
    return Controller6d67c3e7c0b5e2f2c5fac3d11662af78.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
Controller6d67c3e7c0b5e2f2c5fac3d11662af78.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
Controller6d67c3e7c0b5e2f2c5fac3d11662af78.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
    const Controller6d67c3e7c0b5e2f2c5fac3d11662af78Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
        Controller6d67c3e7c0b5e2f2c5fac3d11662af78Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/files'
 */
        Controller6d67c3e7c0b5e2f2c5fac3d11662af78Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller6d67c3e7c0b5e2f2c5fac3d11662af78.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller6d67c3e7c0b5e2f2c5fac3d11662af78.form = Controller6d67c3e7c0b5e2f2c5fac3d11662af78Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
const Controllera613a2ab1bb913489b4ec6bf909f520a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllera613a2ab1bb913489b4ec6bf909f520a.url(options),
    method: 'get',
})

Controllera613a2ab1bb913489b4ec6bf909f520a.definition = {
    methods: ["get","head"],
    url: '/admin/configs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
Controllera613a2ab1bb913489b4ec6bf909f520a.url = (options?: RouteQueryOptions) => {
    return Controllera613a2ab1bb913489b4ec6bf909f520a.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
Controllera613a2ab1bb913489b4ec6bf909f520a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllera613a2ab1bb913489b4ec6bf909f520a.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
Controllera613a2ab1bb913489b4ec6bf909f520a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllera613a2ab1bb913489b4ec6bf909f520a.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
    const Controllera613a2ab1bb913489b4ec6bf909f520aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllera613a2ab1bb913489b4ec6bf909f520a.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
        Controllera613a2ab1bb913489b4ec6bf909f520aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllera613a2ab1bb913489b4ec6bf909f520a.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/configs'
 */
        Controllera613a2ab1bb913489b4ec6bf909f520aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllera613a2ab1bb913489b4ec6bf909f520a.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllera613a2ab1bb913489b4ec6bf909f520a.form = Controllera613a2ab1bb913489b4ec6bf909f520aForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
const Controllerb886f12396da6da52e8fe4e60dd0e8da = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerb886f12396da6da52e8fe4e60dd0e8da.url(options),
    method: 'get',
})

Controllerb886f12396da6da52e8fe4e60dd0e8da.definition = {
    methods: ["get","head"],
    url: '/admin/notices',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
Controllerb886f12396da6da52e8fe4e60dd0e8da.url = (options?: RouteQueryOptions) => {
    return Controllerb886f12396da6da52e8fe4e60dd0e8da.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
Controllerb886f12396da6da52e8fe4e60dd0e8da.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerb886f12396da6da52e8fe4e60dd0e8da.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
Controllerb886f12396da6da52e8fe4e60dd0e8da.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllerb886f12396da6da52e8fe4e60dd0e8da.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
    const Controllerb886f12396da6da52e8fe4e60dd0e8daForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllerb886f12396da6da52e8fe4e60dd0e8da.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
        Controllerb886f12396da6da52e8fe4e60dd0e8daForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerb886f12396da6da52e8fe4e60dd0e8da.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/admin/notices'
 */
        Controllerb886f12396da6da52e8fe4e60dd0e8daForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerb886f12396da6da52e8fe4e60dd0e8da.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllerb886f12396da6da52e8fe4e60dd0e8da.form = Controllerb886f12396da6da52e8fe4e60dd0e8daForm

/**
* Multiple routes resolve to \Inertia\Controller::Controller, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `Controller['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
const Controller = {
    '/': Controller980bb49ee7ae63891f1d891d2fbcf1c9,
    '/dashboard': Controller42a740574ecbfbac32f8cc353fc32db9,
    '/settings/appearance': Controllere19ee86e9cf603ce1a59a1ec5d21dec5,
    '/admin/dashboard': Controller750aeb224105761400ee952169bd178c,
    '/admin/profile': Controller2b603298152ec5dd9b14768a8a90e70d,
    '/admin/demo/components': Controller0671f63d4fbcf6ebcd5dfa1c3b284227,
    '/admin/members': Controller5aced3722abd3042ba1acf3412209c22,
    '/admin/users': Controllerde7b92f5d57ab3be25571f27f05793f8,
    '/admin/depts': Controllerbcbb28436ce745a703a80049dd699d7a,
    '/admin/roles': Controller73a8e8c582c88c585c07959a90a79a61,
    '/admin/dicts': Controllera5e952e879a279ceb9e82984c2d97753,
    '/admin/files': Controller6d67c3e7c0b5e2f2c5fac3d11662af78,
    '/admin/configs': Controllera613a2ab1bb913489b4ec6bf909f520a,
    '/admin/notices': Controllerb886f12396da6da52e8fe4e60dd0e8da,
}

export default Controller