<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Notification;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $query = $user->notifications()->orderBy('created_at', 'desc');

        // Filter by type
        if ($request->has('type')) {
            $query->byType($request->type);
        }

        // Filter by read status
        if ($request->has('is_read')) {
            if ($request->is_read) {
                $query->read();
            } else {
                $query->unread();
            }
        }

        $notifications = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => [
                'notifications' => $notifications,
                'unread_count' => $user->notifications()->unread()->count(),
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $user = auth()->user();
        $notification = $user->notifications()->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'notification' => $notification,
            ]
        ]);
    }

    public function markAsRead(Request $request, $id)
    {
        $user = auth()->user();
        $notification = $user->notifications()->findOrFail($id);
        $notification->markAsRead();

        return response()->json([
            'success' => true,
            'data' => [
                'notification' => $notification,
                'unread_count' => $user->notifications()->unread()->count(),
            ]
        ]);
    }

    public function markAsUnread(Request $request, $id)
    {
        $user = auth()->user();
        $notification = $user->notifications()->findOrFail($id);
        $notification->markAsUnread();

        return response()->json([
            'success' => true,
            'data' => [
                'notification' => $notification,
                'unread_count' => $user->notifications()->unread()->count(),
            ]
        ]);
    }

    public function markAllAsRead(Request $request)
    {
        $user = auth()->user();
        $user->notifications()->unread()->update([
            'is_read' => true,
            'read_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'All notifications marked as read',
                'unread_count' => 0,
            ]
        ]);
    }

    public function delete(Request $request, $id)
    {
        $user = auth()->user();
        $notification = $user->notifications()->findOrFail($id);
        $notification->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Notification deleted',
            ]
        ]);
    }

    public function deleteAll(Request $request)
    {
        $user = auth()->user();
        $user->notifications()->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'All notifications deleted',
            ]
        ]);
    }

    public function unreadCount(Request $request)
    {
        $user = auth()->user();
        $unreadCount = $user->notifications()->unread()->count();

        return response()->json([
            'success' => true,
            'data' => [
                'unread_count' => $unreadCount,
            ]
        ]);
    }
}
