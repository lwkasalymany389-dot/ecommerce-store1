<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class ProductController extends Controller
{
    public function adminIndex(Request $request)
    {
        Log::info("Admin index called");

        $query = Product::with(['category', 'images', 'variants']);

        // Apply filters
        if ($request->category) {
            $query->byCategory($request->category);
        }

        if ($request->brand) {
            $query->byBrand($request->brand);
        }

        if ($request->search) {
            $query->search($request->search);
        }

        if ($request->featured) {
            $query->featured();
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        // Price range filter
        if ($request->min_price) {
            $query->where('price', '>=', $request->min_price);
        }

        if ($request->max_price) {
            $query->where('price', '<=', $request->max_price);
        }

        // Sorting
        $sortBy = $request->sort_by ?? 'created_at';
        $sortOrder = $request->sort_order ?? 'desc';

        if (in_array($sortBy, ['price', 'rating', 'name', 'created_at'])) {
            $query->orderBy($sortBy, $sortOrder);
        }

        // Show all products (active and inactive) for admin
        $products = $query->paginate($request->per_page ?? 12);

        Log::info("Total products returned: " . $products->total());
        Log::info("Products count: " . count($products->items()));

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products->items(),
                'pagination' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'per_page' => $products->perPage(),
                    'total' => $products->total(),
                    'from' => $products->firstItem(),
                    'to' => $products->lastItem(),
                ]
            ]
        ]);
    }

    public function index(Request $request)
    {
        $query = Product::with(['category', 'images', 'variants']);

        // Apply filters
        if ($request->category) {
            $query->byCategory($request->category);
        }

        if ($request->brand) {
            $query->byBrand($request->brand);
        }

        if ($request->search) {
            $query->search($request->search);
        }

        if ($request->featured) {
            $query->featured();
        }

        if ($request->in_stock) {
            $query->inStock();
        }

        // Price range filter
        if ($request->min_price) {
            $query->where('price', '>=', $request->min_price);
        }

        if ($request->max_price) {
            $query->where('price', '<=', $request->max_price);
        }

        // Sorting
        $sortBy = $request->sort_by ?? 'created_at';
        $sortOrder = $request->sort_order ?? 'desc';

        if (in_array($sortBy, ['price', 'rating', 'name', 'created_at'])) {
            $query->orderBy($sortBy, $sortOrder);
        }

        // Show all products (active and inactive) for admin
        $products = $query->paginate($request->per_page ?? 12);

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products->items(),
                'pagination' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'per_page' => $products->perPage(),
                    'total' => $products->total(),
                    'from' => $products->firstItem(),
                    'to' => $products->lastItem(),
                ]
            ]
        ]);
    }

    public function show($slug)
    {
        $product = Product::with([
            'category',
            'images' => function ($query) {
                $query->ordered();
            },
            'variants.attributes',
            'approvedReviews' => function ($query) {
                $query->with('user')->latest();
            }
        ])
        ->where('slug', $slug)
        ->active()
        ->first();

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        // Check if product is in wishlist (for authenticated users)
        $isInWishlist = false;
        if (auth()->check()) {
            $isInWishlist = $product->isInWishlist(auth()->id());
        }

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product,
                'is_in_wishlist' => $isInWishlist,
                'related_products' => $this->getRelatedProducts($product)
            ]
        ]);
    }

    public function featured(Request $request)
    {
        $products = Product::with(['category', 'images'])
            ->active()
            ->featured()
            ->inStock()
            ->limit($request->limit ?? 8)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products
            ]
        ]);
    }

    public function latest(Request $request)
    {
        $products = Product::with(['category', 'images'])
            ->active()
            ->inStock()
            ->latest()
            ->limit($request->limit ?? 8)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products
            ]
        ]);
    }

    public function byCategory($slug, Request $request)
    {
        $category = Category::where('slug', $slug)->active()->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Category not found'
            ], 404);
        }

        $query = Product::with(['category', 'images'])
            ->active()
            ->inStock()
            ->where('category_id', $category->id);

        // Apply additional filters
        if ($request->search) {
            $query->search($request->search);
        }

        if ($request->brand) {
            $query->byBrand($request->brand);
        }

        // Price range filter
        if ($request->min_price) {
            $query->where('price', '>=', $request->min_price);
        }

        if ($request->max_price) {
            $query->where('price', '<=', $request->max_price);
        }

        // Sorting
        $sortBy = $request->sort_by ?? 'created_at';
        $sortOrder = $request->sort_order ?? 'desc';

        if (in_array($sortBy, ['price', 'rating', 'name', 'created_at'])) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $products = $query->paginate($request->per_page ?? 12);

        return response()->json([
            'success' => true,
            'data' => [
                'category' => $category,
                'products' => $products->items(),
                'pagination' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'per_page' => $products->perPage(),
                    'total' => $products->total(),
                    'from' => $products->firstItem(),
                    'to' => $products->lastItem(),
                ]
            ]
        ]);
    }

    public function search(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'q' => 'required|string|min:2',
            'category' => 'nullable|exists:categories,id',
            'brand' => 'nullable|string',
            'min_price' => 'nullable|numeric|min:0',
            'max_price' => 'nullable|numeric|min:0',
            'sort_by' => 'nullable|in:price,name,rating,created_at',
            'sort_order' => 'nullable|in:asc,desc',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $query = Product::with(['category', 'images'])
            ->active()
            ->inStock()
            ->search($request->q);

        if ($request->category) {
            $query->byCategory($request->category);
        }

        if ($request->brand) {
            $query->byBrand($request->brand);
        }

        if ($request->min_price) {
            $query->where('price', '>=', $request->min_price);
        }

        if ($request->max_price) {
            $query->where('price', '<=', $request->max_price);
        }

        $sortBy = $request->sort_by ?? 'created_at';
        $sortOrder = $request->sort_order ?? 'desc';

        if (in_array($sortBy, ['price', 'rating', 'name', 'created_at'])) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $products = $query->paginate($request->per_page ?? 12);

        return response()->json([
            'success' => true,
            'data' => [
                'search_term' => $request->q,
                'products' => $products->items(),
                'pagination' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'per_page' => $products->perPage(),
                    'total' => $products->total(),
                    'from' => $products->firstItem(),
                    'to' => $products->lastItem(),
                ]
            ]
        ]);
    }

    public function brands()
    {
        $brands = Product::active()
            ->whereNotNull('brand')
            ->distinct()
            ->pluck('brand')
            ->sort()
            ->values();

        return response()->json([
            'success' => true,
            'data' => [
                'brands' => $brands
            ]
        ]);
    }

    public function store(Request $request)
    {
        Log::info("Store product request - Data: " . json_encode($request->all()));

        $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'description_en' => 'nullable|string',
            'description_ar' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'nullable|exists:categories,id',
            'image' => 'nullable|image|max:2048',
            'image_url' => 'nullable|url',
            'brand' => 'nullable|string|max:255',
            'sku' => 'nullable|string|max:255|unique:products',
            'featured' => 'nullable|boolean',
            'status' => 'nullable|in:active,inactive',
            'track_quantity' => 'nullable|boolean',
            'has_variants' => 'nullable|boolean',
        ]);

        $product = Product::create([
            'name_en' => $request->name_en,
            'name_ar' => $request->name_ar,
            'description_en' => $request->description_en,
            'description_ar' => $request->description_ar,
            'price' => $request->price,
            'quantity' => (int) $request->stock,
            'status' => $request->status ?? 'active',
            'track_quantity' => $request->track_quantity ?? true,
            'featured' => $request->featured ?? false,
            'has_variants' => $request->has_variants ?? false,
            'category_id' => $request->category_id,
            'brand' => $request->brand,
            'sku' => $request->sku,
            'slug' => Str::slug($request->name_en) . '-' . time(),
        ]);

        Log::info("Product created: {$product->id}");

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $fileName = time() . '_' . $image->getClientOriginalName();
            $image->move(public_path('images/products'), $fileName);
            $product->images()->create([
                'image' => 'images/products/' . $fileName,
                'is_primary' => true,
            ]);
        } elseif ($request->image_url) {
            $product->images()->create([
                'image' => $request->image_url,
                'is_primary' => true,
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product->load('category', 'images'),
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        Log::info("Update product request - ID: {$id}, Data: " . json_encode($request->all()));

        $product = Product::findOrFail($id);

        Log::info("Product found: {$product->id}");

        $request->validate([
            'name_en' => 'required|string|max:255',
            'name_ar' => 'required|string|max:255',
            'description_en' => 'nullable|string',
            'description_ar' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'nullable|exists:categories,id',
            'image' => 'nullable|image|max:2048',
            'image_url' => 'nullable|url',
            'brand' => 'nullable|string|max:255',
            'sku' => 'nullable|string|max:255|unique:products,sku,' . $id,
            'featured' => 'nullable|boolean',
            'status' => 'nullable|in:active,inactive',
            'track_quantity' => 'nullable|boolean',
            'has_variants' => 'nullable|boolean',
        ]);

        Log::info("Validation passed");

        $updateData = [
            'name_en' => $request->name_en,
            'name_ar' => $request->name_ar,
            'description_en' => $request->description_en,
            'description_ar' => $request->description_ar,
            'price' => (float) $request->price,
            'quantity' => (int) $request->stock,
            'category_id' => $request->category_id ? (int) $request->category_id : null,
            'brand' => $request->brand ?? $product->brand,
            'sku' => $request->sku ?? $product->sku,
            'status' => $request->status ?? $product->status,
            'track_quantity' => $request->track_quantity ?? $product->track_quantity,
            'featured' => $request->featured ?? $product->featured,
            'has_variants' => $request->has_variants ?? $product->has_variants,
        ];

        // Only update slug if name changed
        if ($product->name_en !== $request->name_en) {
            $updateData['slug'] = Str::slug($request->name_en) . '-' . time();
        }

        Log::info("Update data: " . json_encode($updateData));

        $product->update($updateData);

        Log::info("Product updated successfully");

        if ($request->hasFile('image')) {
            // Delete old images
            $product->images()->delete();

            $image = $request->file('image');
            $fileName = time() . '_' . $image->getClientOriginalName();
            $image->move(public_path('images/products'), $fileName);
            $product->images()->create([
                'image' => 'images/products/' . $fileName,
                'is_primary' => true,
            ]);
        } elseif ($request->image_url) {
            // Delete old images
            $product->images()->delete();
            $product->images()->create([
                'image' => $request->image_url,
                'is_primary' => true,
            ]);
        }

        Log::info("Returning response");

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product->load('category', 'images'),
            ]
        ]);
    }

    public function updateImage(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $request->validate([
            'image' => 'required|image|max:2048',
        ]);

        // Delete old images
        $product->images()->delete();
        
        $image = $request->file('image');
        $fileName = time() . '_' . $image->getClientOriginalName();
        $image->move(public_path('images/products'), $fileName);
        $product->images()->create([
            'image' => 'images/products/' . $fileName,
            'is_primary' => true,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product->load('category', 'images'),
            ]
        ]);
    }

    public function destroy($id)
    {
        Log::info("Delete product request - ID: {$id}");

        $product = Product::findOrFail($id);

        Log::info("Product found: {$product->id}");

        // Use forceDelete to actually remove from database (not soft delete)
        $product->forceDelete();

        Log::info("Product deleted successfully");

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Product deleted successfully',
            ]
        ]);
    }

    public function trashed()
    {
        $products = Product::onlyTrashed()->with(['category', 'images'])->get();

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products,
                'count' => $products->count()
            ]
        ]);
    }

    public function restore($id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->restore();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Product restored successfully',
                'product' => $product->load('category', 'images')
            ]
        ]);
    }

    public function forceDelete($id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->forceDelete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Product permanently deleted',
            ]
        ]);
    }

    public function restoreFromLogs()
    {
        $logs = \App\Models\ActivityLog::where('action', 'delete')
            ->where('module', 'products')
            ->whereNotNull('old_values')
            ->get();

        $restored = [];

        foreach ($logs as $log) {
            $oldValues = $log->old_values;
            if (isset($oldValues['id'])) {
                $existingProduct = Product::withTrashed()->find($oldValues['id']);
                if (!$existingProduct) {
                    try {
                        $product = Product::create([
                            'name_en' => $oldValues['name_en'] ?? '',
                            'name_ar' => $oldValues['name_ar'] ?? '',
                            'description_en' => $oldValues['description_en'] ?? '',
                            'description_ar' => $oldValues['description_ar'] ?? '',
                            'slug' => $oldValues['slug'] ?? Str::slug($oldValues['name_en'] ?? '') . '-' . time(),
                            'price' => $oldValues['price'] ?? 0,
                            'quantity' => $oldValues['quantity'] ?? $oldValues['stock'] ?? 0,
                            'category_id' => $oldValues['category_id'] ?? null,
                            'brand' => $oldValues['brand'] ?? '',
                            'sku' => $oldValues['sku'] ?? '',
                            'is_active' => true,
                        ]);

                        // Restore images if logged
                        if (isset($oldValues['images']) && is_array($oldValues['images'])) {
                            foreach ($oldValues['images'] as $imageData) {
                                $product->images()->create([
                                    'image' => $imageData['image'] ?? '',
                                    'is_primary' => $imageData['is_primary'] ?? false,
                                ]);
                            }
                        }

                        $restored[] = $product->id;
                    } catch (\Exception $e) {
                        // Skip if error occurs
                    }
                }
            }
        }

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Restored products from logs',
                'restored_count' => count($restored),
                'restored_ids' => $restored
            ]
        ]);
    }

    private function getRelatedProducts($product)
    {
        return Product::with(['category', 'images'])
            ->active()
            ->inStock()
            ->where('id', '!=', $product->id)
            ->where(function ($query) use ($product) {
                $query->where('category_id', $product->category_id)
                      ->orWhere('brand', $product->brand);
            })
            ->inRandomOrder()
            ->limit(4)
            ->get();
    }

    public function lowStock(Request $request)
    {
        $products = Product::with(['category', 'images'])
            ->lowStock()
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products,
                'count' => $products->count()
            ]
        ]);
    }

    public function outOfStock(Request $request)
    {
        $products = Product::with(['category', 'images'])
            ->outOfStock()
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products,
                'count' => $products->count()
            ]
        ]);
    }
}
