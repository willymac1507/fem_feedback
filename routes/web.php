<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\RoadmapController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'Welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::controller(DashboardController::class)->group(function () {
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    });

    Route::controller(CommentController::class)->group(function () {
        Route::post('reply/store', [CommentController::class, 'storeReply'])->name('reply.store');
        Route::post('comment/store', [CommentController::class, 'storeComment'])
            ->name('comment.store');
    });

    Route::controller(RequestController::class)->group(function () {
        Route::get('request/{request}/show', [RequestController::class, 'show'])
            ->name('request.show');
        Route::get('request/{request}/edit', [RequestController::class, 'edit'])->name('request.edit');
        Route::patch('request/{request}/upvote', [RequestController::class, 'upvote'])
            ->name('request.upvote');
        Route::patch('request/{request}/update', [RequestController::class, 'update'])->name('request.update');
        Route::get('request/create', [RequestController::class, 'create'])->name('request.create');
        Route::post('request/store', [RequestController::class, 'store'])->name('request.store');
    });

    Route::controller(RoadmapController::class)->group(function () {
        Route::get('roadmap', [RoadmapController::class, 'index'])->name('roadmap.index');
        Route::get('/roadmap/count', [RoadmapController::class, 'count'])->name('roadmap.count');
    });
});

require __DIR__.'/settings.php';
