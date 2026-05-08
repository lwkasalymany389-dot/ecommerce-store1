<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $query = Category::with(['children' => function ($query) {
            $query->active()->ordered();
        }])->withCount('products');

        if ($request->parent_only) {
            $query->root();
        }

        $categories = $query->active()->ordered()->get();

        return response()->json([
            'success' => true,
            'data' => [
                'categories' => $categories
            ]
        ]);
    }

    public function show($slug)
    {
        $category = Category::with([
            'children' => function ($query) {
                $query->active()->ordered();
            },
            'parent',
            'activeProducts' => function ($query) {
                $query->with(['images'])->limit(8);
            }
        ])
        ->where('slug', $slug)
        ->active()
        ->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Category not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'category' => $category
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'description_en' => 'nullable|string',
            'description_ar' => 'nullable|string',
            'parent_id' => 'nullable|exists:categories,id',
            'image' => 'nullable|image|max:2048',
            'image_url' => 'nullable|url',
            'is_featured' => 'nullable|boolean',
            'sort_order' => 'nullable|integer|min:0',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/categories'), $fileName);
            $imagePath = 'images/categories/' . $fileName;
        } elseif ($request->image_url) {
            $imagePath = $request->image_url;
        }

        $category = Category::create([
            'name_en' => $request->name_en,
            'name_ar' => $request->name_ar,
            'slug' => Str::slug($request->name_en) . '-' . time(),
            'description_en' => $request->description_en,
            'description_ar' => $request->description_ar,
            'parent_id' => $request->parent_id,
            'image' => $imagePath,
            'is_active' => true,
            'is_featured' => $request->is_featured ?? false,
            'sort_order' => $request->sort_order ?? 0,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'category' => $category,
            ]
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);

        $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'description_en' => 'nullable|string',
            'description_ar' => 'nullable|string',
            'parent_id' => 'nullable|exists:categories,id',
            'image' => 'nullable|image|max:2048',
            'image_url' => 'nullable|url',
            'is_featured' => 'nullable|boolean',
            'sort_order' => 'nullable|integer|min:0',
        ]);

        $updateData = [
            'name_en' => $request->name_en,
            'name_ar' => $request->name_ar,
            'slug' => Str::slug($request->name_en) . '-' . time(),
            'description_en' => $request->description_en,
            'description_ar' => $request->description_ar,
            'parent_id' => $request->parent_id,
            'is_featured' => $request->is_featured ?? $category->is_featured,
            'sort_order' => $request->sort_order ?? $category->sort_order,
        ];

        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/categories'), $fileName);
            $imagePath = 'images/categories/' . $fileName;
            $updateData['image'] = $imagePath;
        } elseif ($request->image_url) {
            $updateData['image'] = $request->image_url;
        }

        $category->update($updateData);

        return response()->json([
            'success' => true,
            'data' => [
                'category' => $category,
            ]
        ]);
    }

    public function destroy($id)
    {
        try {
            $category = Category::findOrFail($id);

            // Check if category has products
            if ($category->products()->count() > 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cannot delete category with products. Please delete or reassign products first.'
                ], 400);
            }

            // Check if category has children
            if ($category->children()->count() > 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cannot delete category with subcategories. Please delete subcategories first.'
                ], 400);
            }

            $category->delete();

            return response()->json([
                'success' => true,
                'data' => [
                    'message' => 'Category deleted successfully',
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting category: ' . $e->getMessage()
            ], 500);
        }
    }

    public function tree()
    {
        $categories = Category::with(['children'])
            ->root()
            ->active()
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'categories' => $categories
            ]
        ]);
    }

    public function featured(Request $request)
    {
        $categories = Category::with(['children'])
            ->active()
            ->where('is_featured', true)
            ->ordered()
            ->limit($request->limit ?? 6)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'categories' => $categories
            ]
        ]);
    }
}
