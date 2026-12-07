<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class RoadmapController extends Controller
{
    public function index()
    {
        return Inertia::render('roadmap/Roadmap', []);
    }
}
