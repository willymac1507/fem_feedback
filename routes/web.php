<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RequestController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'Welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::post('dashboard/sort', [DashboardController::class, 'sort'])->name('dashboard.sort');
    Route::get('dashboard/{category}/show', [DashboardController::class, 'show'])
        ->name('dashboard.show');
    Route::patch('request/{request}/upvote', [RequestController::class, 'upvote'])
        ->name('request.upvote');
    Route::post('reply/store', [CommentController::class, 'storeReply'])->name
    ('reply.store');
    Route::get('request/{request}/show', [RequestController::class, 'show'])
        ->name('request.show');
    Route::post('comment/store', [CommentController::class, 'storeComment'])
        ->name('comment.store');
});

require __DIR__ . '/settings.php';
