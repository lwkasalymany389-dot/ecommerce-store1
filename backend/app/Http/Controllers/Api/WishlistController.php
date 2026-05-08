<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        $query = Wishlist::with(['product.images', 'product.category']);

        if (auth()->check()) {
            $query->where('user_id', auth()->id());
        } elseif ($request->session_id) {
            $query->where('session_id', $request->session_id);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $wishlistItems = $query->get();

        return response()->json([
            'success' => true,
            'data' => [
                'wishlist_items' => $wishlistItems,
                'count' => $wishlistItems->count()
            ]
        ]);
    }

    public function add(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;

        if (!$userId && !$sessionId) {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $product = Product::findOrFail($request->product_id);

        // Check if product is already in wishlist
        $existingItem = Wishlist::where('product_id', $request->product_id)
            ->when($userId, function ($query, $userId) {
                return $query->where('user_id', $userId);
            })
            ->when(!$userId && $sessionId, function ($query, $sessionId) {
                return $query->where('session_id', $sessionId);
            })
            ->first();

        if ($existingItem) {
            return response()->json([
                'success' => false,
                'message' => 'Product is already in wishlist'
            ], 422);
        }

        $wishlistItem = Wishlist::create([
            'user_id' => $userId,
            'session_id' => $sessionId,
            'product_id' => $request->product_id,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Product added to wishlist successfully',
            'data' => [
                'wishlist_item' => $wishlistItem->load(['product.images', 'product.category'])
            ]
        ]);
    }

    public function remove(Request $request, $productId)
    {
        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;

        if (!$userId && !$sessionId) {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $wishlistItem = Wishlist::where('product_id', $productId)
            ->when($userId, function ($query, $userId) {
                return $query->where('user_id', $userId);
            })
            ->when(!$userId && $sessionId, function ($query, $sessionId) {
                return $query->where('session_id', $sessionId);
            })
            ->first();

        if (!$wishlistItem) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found in wishlist'
            ], 404);
        }

        $wishlistItem->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product removed from wishlist successfully'
        ]);
    }

    public function toggle(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;

        if (!$userId && !$sessionId) {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        // Check if product exists in wishlist
        $existingItem = Wishlist::where('product_id', $request->product_id)
            ->when($userId, function ($query, $userId) {
                return $query->where('user_id', $userId);
            })
            ->when(!$userId && $sessionId, function ($query, $sessionId) {
                return $query->where('session_id', $sessionId);
            })
            ->first();

        if ($existingItem) {
            $existingItem->delete();
            $isAdded = false;
        } else {
            Wishlist::create([
                'user_id' => $userId,
                'session_id' => $sessionId,
                'product_id' => $request->product_id,
            ]);
            $isAdded = true;
        }

        return response()->json([
            'success' => true,
            'message' => $isAdded ? 'Product added to wishlist' : 'Product removed from wishlist',
            'data' => [
                'is_in_wishlist' => $isAdded
            ]
        ]);
    }

    public function clear(Request $request)
    {
        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;

        if (!$userId && !$sessionId) {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $query = Wishlist::query();
        
        if ($userId) {
            $query->where('user_id', $userId);
        } elseif ($sessionId) {
            $query->where('session_id', $sessionId);
        }
        
        $query->delete();

        return response()->json([
            'success' => true,
            'message' => 'Wishlist cleared successfully'
        ]);
    }

    public function check(Request $request)
    {
        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;
        $productId = $request->query('product_id');

        if (!$userId && !$sessionId) {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        if (!$productId) {
            return response()->json([
                'success' => false,
                'message' => 'Product ID is required'
            ], 400);
        }

        $isInWishlist = Wishlist::where('product_id', $productId)
            ->when($userId, function ($query, $userId) {
                return $query->where('user_id', $userId);
            })
            ->when(!$userId && $sessionId, function ($query, $sessionId) {
                return $query->where('session_id', $sessionId);
            })
            ->exists();

        return response()->json([
            'success' => true,
            'data' => [
                'is_in_wishlist' => $isInWishlist
            ]
        ]);
    }

    public function count(Request $request)
    {
        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;

        if (!$userId && !$sessionId) {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $query = Wishlist::query();
        
        if ($userId) {
            $query->where('user_id', $userId);
        } elseif ($sessionId) {
            $query->where('session_id', $sessionId);
        }
        
        $count = $query->count();

        return response()->json([
            'success' => true,
            'data' => [
                'count' => $count
            ]
        ]);
    }
}
