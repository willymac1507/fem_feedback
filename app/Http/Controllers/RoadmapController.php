<?php

namespace App\Http\Controllers;

use App\Services\RequestService;
use Illuminate\Http\Request as HttpRequest;
use Inertia\Inertia;

class RoadmapController extends Controller
{
    public function __construct(
        private readonly RequestService $requestService
    )
    {
    }

    public function index(HttpRequest $httpRequest)
    {
        $status = $httpRequest->query('status') ?? 'planned';
        $data = $this->requestService->getCategorised($status);
        $counts = $this->requestService->countCategories();

        return Inertia::render('roadmap/Roadmap', ['data' => [
            'status' => $status,
            'data' => $data,
            'counts' => $counts,
        ],
        ]);
    }

    public function count()
    {
        $counts = $this->requestService->countCategories();
        return back()->with(['counts' => $counts]);
    }
}
