import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CommentController::storeReply
* @see app/Http/Controllers/CommentController.php:22
* @route '/reply/store'
*/
export const storeReply = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeReply.url(options),
    method: 'post',
})

storeReply.definition = {
    methods: ["post"],
    url: '/reply/store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CommentController::storeReply
* @see app/Http/Controllers/CommentController.php:22
* @route '/reply/store'
*/
storeReply.url = (options?: RouteQueryOptions) => {
    return storeReply.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CommentController::storeReply
* @see app/Http/Controllers/CommentController.php:22
* @route '/reply/store'
*/
storeReply.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeReply.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CommentController::storeReply
* @see app/Http/Controllers/CommentController.php:22
* @route '/reply/store'
*/
const storeReplyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeReply.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CommentController::storeReply
* @see app/Http/Controllers/CommentController.php:22
* @route '/reply/store'
*/
storeReplyForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeReply.url(options),
    method: 'post',
})

storeReply.form = storeReplyForm

/**
* @see \App\Http\Controllers\CommentController::storeComment
* @see app/Http/Controllers/CommentController.php:43
* @route '/comment/store'
*/
export const storeComment = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeComment.url(options),
    method: 'post',
})

storeComment.definition = {
    methods: ["post"],
    url: '/comment/store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CommentController::storeComment
* @see app/Http/Controllers/CommentController.php:43
* @route '/comment/store'
*/
storeComment.url = (options?: RouteQueryOptions) => {
    return storeComment.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CommentController::storeComment
* @see app/Http/Controllers/CommentController.php:43
* @route '/comment/store'
*/
storeComment.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeComment.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CommentController::storeComment
* @see app/Http/Controllers/CommentController.php:43
* @route '/comment/store'
*/
const storeCommentForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeComment.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CommentController::storeComment
* @see app/Http/Controllers/CommentController.php:43
* @route '/comment/store'
*/
storeCommentForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeComment.url(options),
    method: 'post',
})

storeComment.form = storeCommentForm

const CommentController = { storeReply, storeComment }

export default CommentController