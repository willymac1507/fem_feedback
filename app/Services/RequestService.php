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
                    $query->whereRaw('LOWER(category) = ?', [strtolower($filter)]);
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

    public function getCategorised($category): Collection
    {
        return RequestModel::with(['comments.replies', 'comments.user', 'comments.replies.user'])
            ->withCount('comments')
            ->where('status', $category)
            ->get();
    }

    public function countCategories(): array
    {
        $planned = RequestModel::where('status', 'planned')->count();
        $inProgress = RequestModel::where('status', 'in-progress')->count();
        $live = RequestModel::where('status', 'live')->count();
        $all = RequestModel::all()->count();

        return ['planned' => $planned, 'inProgress' => $inProgress, 'live' =>
            $live, 'all' => $all];
    }
}
