<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Chat;
use App\Models\ChatMessage;

class ChatController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $query = Chat::with(['user', 'admin', 'messages' => function($q) {
            $q->orderBy('created_at', 'desc')->limit(20);
        }]);

        if ($user->role === 'admin') {
            $query->where('admin_id', $user->id)->orWhereNull('admin_id');
        } else {
            $query->where('user_id', $user->id);
        }

        $chats = $query->orderBy('last_message_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => [
                'chats' => $chats,
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $chat = Chat::with(['user', 'admin', 'messages' => function($q) {
            $q->orderBy('created_at', 'asc');
        }])->findOrFail($id);

        $user = auth()->user();
        if ($user->role !== 'admin' && $chat->user_id !== $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'chat' => $chat,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'subject' => 'nullable|string',
            'message' => 'required|string',
        ]);

        $user = auth()->user();

        $chat = Chat::create([
            'user_id' => $user->id,
            'subject' => $request->subject,
            'is_active' => true,
        ]);

        $message = ChatMessage::create([
            'chat_id' => $chat->id,
            'sender_id' => $user->id,
            'message' => $request->message,
            'is_read' => false,
        ]);

        $chat->update(['last_message_at' => now()]);

        return response()->json([
            'success' => true,
            'data' => [
                'chat' => $chat->load('messages'),
            ]
        ]);
    }

    public function sendMessage(Request $request, $id)
    {
        $request->validate([
            'message' => 'required|string',
        ]);

        $chat = Chat::findOrFail($id);
        $user = auth()->user();

        if ($user->role !== 'admin' && $chat->user_id !== $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $message = ChatMessage::create([
            'chat_id' => $chat->id,
            'sender_id' => $user->id,
            'message' => $request->message,
            'is_read' => false,
        ]);

        $chat->update([
            'last_message_at' => now(),
            'admin_id' => $user->role === 'admin' ? $user->id : $chat->admin_id,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'message' => $message,
            ]
        ]);
    }

    public function markAsRead(Request $request, $chatId)
    {
        $chat = Chat::findOrFail($chatId);
        $user = auth()->user();

        if ($user->role !== 'admin' && $chat->user_id !== $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        ChatMessage::where('chat_id', $chatId)
            ->where('sender_id', '!=', $user->id)
            ->update(['is_read' => true]);

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Messages marked as read',
            ]
        ]);
    }

    public function closeChat(Request $request, $id)
    {
        $chat = Chat::findOrFail($id);
        $user = auth()->user();

        if ($user->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $chat->update(['is_active' => false]);

        return response()->json([
            'success' => true,
            'data' => [
                'chat' => $chat,
            ]
        ]);
    }

    public function assignAdmin(Request $request, $id)
    {
        $chat = Chat::findOrFail($id);
        $user = auth()->user();

        if ($user->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $chat->update(['admin_id' => $user->id]);

        return response()->json([
            'success' => true,
            'data' => [
                'chat' => $chat,
            ]
        ]);
    }
}
