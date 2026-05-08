<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Backup;
use Illuminate\Support\Facades\Artisan;
use Carbon\Carbon;

class BackupController extends Controller
{
    public function index(Request $request)
    {
        $query = Backup::with('creator')->orderBy('created_at', 'desc');

        // Filter by type
        if ($request->has('type')) {
            $query->ofType($request->type);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $backups = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => [
                'backups' => $backups,
            ]
        ]);
    }

    public function create(Request $request)
    {
        $request->validate([
            'type' => 'required|in:full,database,files',
            'name' => 'required|string',
        ]);

        $user = auth()->user();
        $backup = Backup::create([
            'name' => $request->name,
            'type' => $request->type,
            'status' => 'pending',
            'created_by' => $user->id,
        ]);

        // Simulate backup creation (in production, this would be a background job)
        try {
            $fileName = 'backup_' . Carbon::now()->format('Y_m_d_His') . '.sql';
            $filePath = storage_path('backups/' . $fileName);

            // Execute mysqldump command
            $command = sprintf(
                'mysqldump -u%s -p%s %s > %s',
                config('database.connections.mysql.username'),
                config('database.connections.mysql.password'),
                config('database.connections.mysql.database'),
                $filePath
            );

            exec($command, $output, $returnVar);

            if ($returnVar === 0) {
                $fileSize = filesize($filePath) / 1024 / 1024; // Convert to MB

                $backup->update([
                    'file_path' => $filePath,
                    'size' => $fileSize,
                    'status' => 'completed',
                    'completed_at' => now(),
                ]);
            } else {
                $backup->update([
                    'status' => 'failed',
                    'error_message' => 'Backup failed',
                ]);
            }
        } catch (\Exception $e) {
            $backup->update([
                'status' => 'failed',
                'error_message' => $e->getMessage(),
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'backup' => $backup,
            ]
        ]);
    }

    public function download(Request $request, $id)
    {
        $backup = Backup::findOrFail($id);

        if ($backup->status !== 'completed') {
            return response()->json([
                'success' => false,
                'message' => 'Backup not completed'
            ], 400);
        }

        if (!file_exists($backup->file_path)) {
            return response()->json([
                'success' => false,
                'message' => 'Backup file not found'
            ], 404);
        }

        return response()->download($backup->file_path);
    }

    public function delete(Request $request, $id)
    {
        $backup = Backup::findOrFail($id);

        // Delete file if exists
        if ($backup->file_path && file_exists($backup->file_path)) {
            unlink($backup->file_path);
        }

        $backup->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Backup deleted successfully',
            ]
        ]);
    }

    public function stats(Request $request)
    {
        $stats = [
            'total_backups' => Backup::count(),
            'completed_backups' => Backup::completed()->count(),
            'pending_backups' => Backup::pending()->count(),
            'failed_backups' => Backup::failed()->count(),
            'total_size' => Backup::completed()->sum('size'),
            'latest_backup' => Backup::completed()->orderBy('completed_at', 'desc')->first(),
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'stats' => $stats,
            ]
        ]);
    }
}
