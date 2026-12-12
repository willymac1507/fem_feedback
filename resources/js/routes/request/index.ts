import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
export const show = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/request/{request}/show',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
show.url = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { request: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { request: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            request: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        request: typeof args.request === 'object'
        ? args.request.id
        : args.request,
    }

    return show.definition.url
            .replace('{request}', parsedArgs.request.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
show.get = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
show.head = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
const showForm = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
showForm.get = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::show
* @see app/Http/Controllers/RequestController.php:56
* @route '/request/{request}/show'
*/
showForm.head = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
export const edit = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/request/{request}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
edit.url = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { request: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { request: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            request: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        request: typeof args.request === 'object'
        ? args.request.id
        : args.request,
    }

    return edit.definition.url
            .replace('{request}', parsedArgs.request.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
edit.get = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
edit.head = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
const editForm = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
editForm.get = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::edit
* @see app/Http/Controllers/RequestController.php:66
* @route '/request/{request}/edit'
*/
editForm.head = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\RequestController::upvote
* @see app/Http/Controllers/RequestController.php:76
* @route '/request/{request}/upvote'
*/
export const upvote = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: upvote.url(args, options),
    method: 'patch',
})

upvote.definition = {
    methods: ["patch"],
    url: '/request/{request}/upvote',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\RequestController::upvote
* @see app/Http/Controllers/RequestController.php:76
* @route '/request/{request}/upvote'
*/
upvote.url = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { request: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { request: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            request: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        request: typeof args.request === 'object'
        ? args.request.id
        : args.request,
    }

    return upvote.definition.url
            .replace('{request}', parsedArgs.request.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RequestController::upvote
* @see app/Http/Controllers/RequestController.php:76
* @route '/request/{request}/upvote'
*/
upvote.patch = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: upvote.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\RequestController::upvote
* @see app/Http/Controllers/RequestController.php:76
* @route '/request/{request}/upvote'
*/
const upvoteForm = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: upvote.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\RequestController::upvote
* @see app/Http/Controllers/RequestController.php:76
* @route '/request/{request}/upvote'
*/
upvoteForm.patch = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: upvote.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

upvote.form = upvoteForm

/**
* @see \App\Http\Controllers\RequestController::update
* @see app/Http/Controllers/RequestController.php:86
* @route '/request/{request}/update'
*/
export const update = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/request/{request}/update',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\RequestController::update
* @see app/Http/Controllers/RequestController.php:86
* @route '/request/{request}/update'
*/
update.url = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { request: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { request: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            request: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        request: typeof args.request === 'object'
        ? args.request.id
        : args.request,
    }

    return update.definition.url
            .replace('{request}', parsedArgs.request.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RequestController::update
* @see app/Http/Controllers/RequestController.php:86
* @route '/request/{request}/update'
*/
update.patch = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\RequestController::update
* @see app/Http/Controllers/RequestController.php:86
* @route '/request/{request}/update'
*/
const updateForm = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\RequestController::update
* @see app/Http/Controllers/RequestController.php:86
* @route '/request/{request}/update'
*/
updateForm.patch = (args: { request: number | { id: number } } | [request: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/request/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RequestController::create
* @see app/Http/Controllers/RequestController.php:48
* @route '/request/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\RequestController::store
* @see app/Http/Controllers/RequestController.php:29
* @route '/request/store'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/request/store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\RequestController::store
* @see app/Http/Controllers/RequestController.php:29
* @route '/request/store'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RequestController::store
* @see app/Http/Controllers/RequestController.php:29
* @route '/request/store'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\RequestController::store
* @see app/Http/Controllers/RequestController.php:29
* @route '/request/store'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\RequestController::store
* @see app/Http/Controllers/RequestController.php:29
* @route '/request/store'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const request = {
    show: Object.assign(show, show),
    edit: Object.assign(edit, edit),
    upvote: Object.assign(upvote, upvote),
    update: Object.assign(update, update),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
}

export default request