<?php

namespace App\Http\Controllers;

use App\Models\Request;
use Illuminate\Http\Request as HttpRequest;
use Inertia\Inertia;

class RequestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(HttpRequest $request, Request $req)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(HttpRequest $httpRequest, Request $request)
    {
        $selectedRequest = Request::where(['id' => $request->id])
            ->withCount('comments')
            ->with(['comments', 'comments.user', 'comments.replies', 'comments.replies.user'])
            ->first();
        return Inertia::render('feedback/FeedbackDetail', ['selectedRequest'
        => $selectedRequest]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(HttpRequest $request)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function upvote(HttpRequest $httpRequest, Request $request)
    {
        $attributes = $httpRequest->validate([
            'upvote' => 'required|numeric',
        ]);
        $request->update($attributes);

        return back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(HttpRequest $request)
    {
        //
    }
}
