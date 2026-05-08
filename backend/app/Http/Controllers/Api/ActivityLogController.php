<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ActivityLog;

class ActivityLogController extends Controller
{
    public function index(Request $request)
    {
        $query = ActivityLog::with('user')->orderBy('created_at', 'desc');

        // Filter by user
        if ($request->has('user_id')) {
            $query->forUser($request->user_id);
        }

        // Filter by module
        if ($request->has('module')) {
            $query->forModule($request->module);
        }

        // Filter by action
        if ($request->has('action')) {
            $query->forAction($request->action);
        }

        // Filter by date range
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('created_at', [$request->start_date, $request->end_date]);
        }

        $logs = $query->paginate(50);

        return response()->json([
            'success' => true,
            'data' => [
                'logs' => $logs,
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $log = ActivityLog::with('user')->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'log' => $log,
            ]
        ]);
    }

    public function modules(Request $request)
    {
        $modules = ActivityLog::select('module')->distinct()->pluck('module');

        return response()->json([
            'success' => true,
            'data' => [
                'modules' => $modules,
            ]
        ]);
    }

    public function actions(Request $request)
    {
        $actions = ActivityLog::select('action')->distinct()->pluck('action');

        return response()->json([
            'success' => true,
            'data' => [
                'actions' => $actions,
            ]
        ]);
    }

    public function stats(Request $request)
    {
        $startDate = $request->get('start_date', now()->subDays(30)->toDateString());
        $endDate = $request->get('end_date', now()->toDateString());

        $stats = [
            'total_logs' => ActivityLog::whereBetween('created_at', [$startDate, $endDate])->count(),
            'unique_users' => ActivityLog::whereBetween('created_at', [$startDate, $endDate])->distinct('user_id')->count('user_id'),
            'by_module' => ActivityLog::whereBetween('created_at', [$startDate, $endDate])
                ->selectRaw('module, COUNT(*) as count')
                ->groupBy('module')
                ->get(),
            'by_action' => ActivityLog::whereBetween('created_at', [$startDate, $endDate])
                ->selectRaw('action, COUNT(*) as count')
                ->groupBy('action')
                ->get(),
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'stats' => $stats,
            ]
        ]);
    }
}
