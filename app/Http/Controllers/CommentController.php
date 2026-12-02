<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Reply;
use Illuminate\Http\Request as HttpRequest;

class CommentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function storeReply(HttpRequest $request)
    {
        $attributes = request()->validate([
            'content' => 'required',
            'comment_id' => ['required', 'exists:comments,id'],
            'user_id' => ['required', 'exists:users,id'],
            'replyTo' => ['nullable', 'string', 'max:100'],
        ]);

        Reply::create($attributes);
        return back();
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    public function storeComment(HttpRequest $request)
    {
        $attributes = $request->validate([
            'content' => 'required',
            'request_id' => ['required', 'exists:requests,id'],
            'user_id' => ['required', 'exists:users,id'],
        ]);

        Comment::create($attributes);
        return back();
    }

    /**
     * Display the specified resource.
     */
    public function show(Comment $comment)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Comment $comment)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Comment $comment)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Comment $comment)
    {
        //
    }
}
