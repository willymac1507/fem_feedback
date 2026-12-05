<?php

namespace App\Services;

use App\Models\Request as RequestModel;
use Illuminate\Support\Collection;

class RequestService
{
    public function getSorted($sortField, $sortDir): Collection
    {
        return RequestModel::with(['comments.replies', 'comments.user', 'comments.replies.user'])
            ->withCount('comments')
            ->orderBy($sortField, $sortDir)
            ->get();
    }

    public function getFiltered($sortField, $sortDir, $filter): Collection
    {
        return RequestModel::with(['comments.replies', 'comments.user', 'comments.replies.user'])
            ->withCount('comments')
            ->where(function ($query) use ($filter) {
                if ($filter && $filter !== 'all') {
                    $query->whereRaw('LOWER(category) = ?', [strtolower
                    ($filter)]);
                }
            })
            ->orderBy($sortField, $sortDir)
            ->get();
    }

    public function getSelected($id): RequestModel
    {
        return RequestModel::where(['id' => $id])
            ->withCount('comments')
            ->with(['comments', 'comments.user', 'comments.replies', 'comments.replies.user'])
            ->first();
    }

    public function getCategories(): Collection
    {
        return RequestModel::select('category')
            ->distinct()
            ->orderBy('category', 'asc')
            ->pluck('category');
    }
}
