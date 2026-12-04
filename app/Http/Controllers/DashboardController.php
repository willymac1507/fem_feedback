<?php

namespace App\Http\Controllers;

use App\Models\Request;
use App\Services\RequestService;
use Illuminate\Http\Request as HttpRequest;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class DashboardController extends Controller
{
    public function __construct(
        private readonly RequestService $service
    )
    {
    }

    /**
     * Display a listing of the resource.
     */
    public function index(HttpRequest $request): InertiaResponse
    {
        $sortField = $request->query('sortField') ? $request->query('sortField') : 'upvote';
        $sortDirection = $request->query('sortDirection') ? $request->query('sortDirection') : 'desc';
        $filter = $request->query('filter') ? $request->query('filter') : '';
        $data = $this->service->getFiltered($sortField, $sortDirection,
            $filter);
        return Inertia::render('Dashboard', ['data' => $data]);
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
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(HttpRequest $request, string $category)
    {
        $sortField = $request->query('sortField') ? $request->query('sortField') : 'upvote';
        $sortDirection = $request->query('sortDirection') ? $request->query('sortDirection') : 'desc';
        $data = $this->service->getFiltered($sortField,
            $sortDirection, $category);

        return Inertia::render('Dashboard', ['data' => $data]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
