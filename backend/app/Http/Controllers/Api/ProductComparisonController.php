<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProductComparison;
use App\Models\Product;

class ProductComparisonController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $comparisons = $user->comparisons()->with('product.category', 'product.brand')->get();

        $products = $comparisons->map(function ($comparison) {
            return $comparison->product;
        });

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products,
                'count' => $products->count(),
            ]
        ]);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|integer|exists:products,id',
        ]);

        $user = auth()->user();
        $productId = $request->product_id;

        // Check if already in comparison
        $existing = ProductComparison::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            return response()->json([
                'success' => false,
                'message' => 'Product already in comparison'
            ], 400);
        }

        // Limit to 4 products
        $count = $user->comparisons()->count();
        if ($count >= 4) {
            return response()->json([
                'success' => false,
                'message' => 'Maximum 4 products can be compared'
            ], 400);
        }

        $comparison = ProductComparison::create([
            'user_id' => $user->id,
            'product_id' => $productId,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'comparison' => $comparison,
                'message' => 'Product added to comparison',
            ]
        ]);
    }

    public function remove(Request $request, $productId)
    {
        $user = auth()->user();
        
        $comparison = ProductComparison::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first();

        if (!$comparison) {
            return response()->json([
                'success' => false,
                'message' => 'Product not in comparison'
            ], 404);
        }

        $comparison->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Product removed from comparison',
            ]
        ]);
    }

    public function clear(Request $request)
    {
        $user = auth()->user();
        $user->comparisons()->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Comparison cleared',
            ]
        ]);
    }

    public function compare(Request $request)
    {
        $user = auth()->user();
        $comparisons = $user->comparisons()->with('product.category', 'product.brand')->get();

        if ($comparisons->count() < 2) {
            return response()->json([
                'success' => false,
                'message' => 'At least 2 products required for comparison'
            ], 400);
        }

        $products = $comparisons->map(function ($comparison) {
            return $comparison->product;
        });

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $products,
                'comparison_data' => $this->formatComparisonData($products),
            ]
        ]);
    }

    private function formatComparisonData($products)
    {
        return $products->map(function ($product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'original_price' => $product->original_price,
                'discount' => $product->discount,
                'stock' => $product->stock,
                'category' => $product->category ? $product->category->name : null,
                'brand' => $product->brand ? $product->brand->name : null,
                'rating' => $product->approvedReviews()->avg('rating'),
                'reviews_count' => $product->approvedReviews()->count(),
                'description' => $product->description,
                'images' => $product->getMedia('product_images')->map(function ($media) {
                    return $media->getUrl();
                }),
            ];
        });
    }
}
