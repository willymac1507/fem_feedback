import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/roadmap',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RoadmapController::index
* @see app/Http/Controllers/RoadmapController.php:17
* @route '/roadmap'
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
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
export const count = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: count.url(options),
    method: 'get',
})

count.definition = {
    methods: ["get","head"],
    url: '/roadmap/count',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
count.url = (options?: RouteQueryOptions) => {
    return count.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
count.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: count.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
count.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: count.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
const countForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: count.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
countForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: count.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RoadmapController::count
* @see app/Http/Controllers/RoadmapController.php:37
* @route '/roadmap/count'
*/
countForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: count.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

count.form = countForm

const roadmap = {
    index: Object.assign(index, index),
    count: Object.assign(count, count),
}

export default roadmap