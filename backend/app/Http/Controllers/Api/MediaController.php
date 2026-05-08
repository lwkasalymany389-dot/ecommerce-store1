<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Media;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    public function index(Request $request)
    {
        $query = Media::with('user')->orderBy('created_at', 'desc');

        // Filter by file type
        if ($request->has('file_type')) {
            $query->where('file_type', $request->file_type);
        }

        // Filter by user
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        $media = $query->get();

        return response()->json([
            'success' => true,
            'data' => [
                'media' => $media,
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $media = Media::with('user')->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'media' => $media,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:10240', // Max 10MB
            'file_type' => 'required|string|in:image,video,document',
        ]);

        $user = auth()->user();
        $file = $request->file('file');
        $path = $file->store('media', 'public');

        $media = Media::create([
            'user_id' => $user->id,
            'file_name' => $file->getClientOriginalName(),
            'file_path' => $path,
            'file_type' => $request->file_type,
            'mime_type' => $file->getMimeType(),
            'file_size' => $file->getSize(),
            'disk' => 'public',
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'media' => $media,
            ]
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $media = Media::findOrFail($id);

        // Delete file from storage
        Storage::disk($media->disk)->delete($media->file_path);

        $media->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Media deleted successfully',
            ]
        ]);
    }

    public function getImages(Request $request)
    {
        $media = Media::images()->with('user')->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => [
                'media' => $media,
            ]
        ]);
    }

    public function getVideos(Request $request)
    {
        $media = Media::videos()->with('user')->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => [
                'media' => $media,
            ]
        ]);
    }

    public function getDocuments(Request $request)
    {
        $media = Media::documents()->with('user')->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => [
                'media' => $media,
            ]
        ]);
    }
}
