<?php

namespace App\Http\Controllers;

use App\Models\Request;
use App\Services\RequestService;
use Illuminate\Http\Request as HttpRequest;
use Inertia\Inertia;

class RequestController extends Controller
{
    public function __construct(
        private readonly RequestService $requestService
    )
    {
    }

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
    public function store(HttpRequest $HttpRequest)
    {
        $attributes = $HttpRequest->validate([
                'user_id' => 'required|exists:users,id',
                'title' => 'required',
                'description' => 'required|max:250',
                'category' => 'required',
                'status' => 'required',
            ]
        );

        Request::create($attributes);
        Inertia::flash('message', 'Your feedback has been sent!');
        return redirect(route('dashboard'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('feedback/FeedbackAdd', []);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request)
    {
        $selectedRequest = $this->requestService->getSelected($request->id);
        return Inertia::render('feedback/FeedbackDetail', ['selectedRequest'
        => $selectedRequest,]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request)
    {
        $selectedRequest = $this->requestService->getSelected($request->id);
        return Inertia::render('feedback/FeedbackEdit', ['selectedRequest'
        => $selectedRequest]);
    }

    /**
     * Upvote the specified request.
     */
    public function upvote(HttpRequest $httpRequest, Request $request)
    {
        $attributes = $httpRequest->validate([
            'upvote' => 'required|numeric',
        ]);
        $request->update($attributes);
        Inertia::flash('message', 'Request upvoted!');
        return back();
    }

    public function update(HttpRequest $httpRequest, Request $request)
    {

        $attributes = $httpRequest->validate([
            'title' => 'required',
            'description' => 'required|max:250',
            'category' => 'required',
            'status' => 'required',
        ]);

        $request->update($attributes);
        Inertia::flash('message', 'Your request has been updated.');
        return redirect()->route('request.show', $request->id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(HttpRequest $request)
    {
        //
    }
}
