<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\EmailTemplate;

class EmailTemplateController extends Controller
{
    public function index(Request $request)
    {
        $query = EmailTemplate::orderBy('created_at', 'desc');

        // Filter by active status
        if ($request->has('is_active')) {
            $query->where('is_active', $request->is_active);
        }

        $templates = $query->get();

        return response()->json([
            'success' => true,
            'data' => [
                'templates' => $templates,
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $template = EmailTemplate::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'template' => $template,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'slug' => 'required|string|unique:email_templates,slug',
            'subject' => 'required|string',
            'body' => 'required|string',
            'variables' => 'nullable|array',
            'is_active' => 'sometimes|boolean',
        ]);

        $template = EmailTemplate::create([
            'name' => $request->name,
            'slug' => $request->slug,
            'subject' => $request->subject,
            'body' => $request->body,
            'variables' => $request->variables,
            'is_active' => $request->is_active ?? true,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'template' => $template,
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'sometimes|string',
            'slug' => 'sometimes|string|unique:email_templates,slug,' . $id,
            'subject' => 'sometimes|string',
            'body' => 'sometimes|string',
            'variables' => 'sometimes|array',
            'is_active' => 'sometimes|boolean',
        ]);

        $template = EmailTemplate::findOrFail($id);
        $template->update($request->all());

        return response()->json([
            'success' => true,
            'data' => [
                'template' => $template,
            ]
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $template = EmailTemplate::findOrFail($id);
        $template->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Email template deleted successfully',
            ]
        ]);
    }

    public function toggleActive(Request $request, $id)
    {
        $template = EmailTemplate::findOrFail($id);
        $template->update([
            'is_active' => !$template->is_active,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'template' => $template,
            ]
        ]);
    }

    public function getBySlug(Request $request, $slug)
    {
        $template = EmailTemplate::bySlug($slug)->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => [
                'template' => $template,
            ]
        ]);
    }
}
