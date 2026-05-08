<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CartController extends Controller
{
    public function index(Request $request)
    {
        $query = Cart::with(['product', 'variant']);

        if (auth()->check()) {
            $query->forUser(auth()->id());
        } elseif ($request->session_id) {
            $query->forSession($request->session_id);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $cartItems = $query->get();

        $total = $cartItems->sum(function ($item) {
            return $item->quantity * $item->price;
        });

        return response()->json([
            'success' => true,
            'data' => [
                'cart_items' => $cartItems,
                'total' => $total,
                'total_formatted' => number_format($total, 2),
                'items_count' => $cartItems->sum('quantity')
            ]
        ]);
    }

    public function add(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
            'variant_id' => 'nullable|exists:product_variants,id',
            'quantity' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $product = Product::findOrFail($request->product_id);
        $variant = null;

        if ($request->variant_id) {
            $variant = ProductVariant::findOrFail($request->variant_id);
            
            // Check if variant belongs to product
            if ($variant->product_id !== $product->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Variant does not belong to this product'
                ], 422);
            }

            // Check variant stock
            if ($variant->quantity < $request->quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Not enough stock available'
                ], 422);
            }
        } else {
            // Check product stock
            if ($product->track_quantity && $product->quantity < $request->quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Not enough stock available'
                ], 422);
            }
        }

        $userId = auth()->check() ? auth()->id() : null;
        $sessionId = $request->session_id;

        // Check if item already exists in cart
        $existingItem = Cart::where('product_id', $request->product_id)
            ->where('variant_id', $request->variant_id)
            ->when($userId, function ($query, $userId) {
                return $query->where('user_id', $userId);
            })
            ->when(!$userId && $sessionId, function ($query, $sessionId) {
                return $query->where('session_id', $sessionId);
            })
            ->first();

        if ($existingItem) {
            // Update quantity
            $newQuantity = $existingItem->quantity + $request->quantity;
            
            if ($variant) {
                if ($variant->quantity < $newQuantity) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Not enough stock available'
                    ], 422);
                }
            } elseif ($product->track_quantity) {
                if ($product->quantity < $newQuantity) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Not enough stock available'
                    ], 422);
                }
            }

            $existingItem->update(['quantity' => $newQuantity]);
            $cartItem = $existingItem;
        } else {
            // Add new item
            $price = $variant ? $variant->price : $product->price;
            
            $cartItem = Cart::create([
                'user_id' => $userId,
                'session_id' => $sessionId,
                'product_id' => $request->product_id,
                'variant_id' => $request->variant_id,
                'quantity' => $request->quantity,
                'price' => $price,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Item added to cart successfully',
            'data' => [
                'cart_item' => $cartItem->load(['product', 'variant'])
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'quantity' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $query = Cart::with(['product', 'variant']);

        if (auth()->check()) {
            $query->forUser(auth()->id());
        } elseif ($request->session_id) {
            $query->forSession($request->session_id);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $cartItem = $query->findOrFail($id);

        // Check stock
        if ($cartItem->variant) {
            if ($cartItem->variant->quantity < $request->quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Not enough stock available'
                ], 422);
            }
        } elseif ($cartItem->product->track_quantity) {
            if ($cartItem->product->quantity < $request->quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Not enough stock available'
                ], 422);
            }
        }

        $cartItem->update(['quantity' => $request->quantity]);

        return response()->json([
            'success' => true,
            'message' => 'Cart item updated successfully',
            'data' => [
                'cart_item' => $cartItem->load(['product', 'variant'])
            ]
        ]);
    }

    public function remove(Request $request, $id)
    {
        $query = Cart::query();

        if (auth()->check()) {
            $query->forUser(auth()->id());
        } elseif ($request->session_id) {
            $query->forSession($request->session_id);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $cartItem = $query->findOrFail($id);
        $cartItem->delete();

        return response()->json([
            'success' => true,
            'message' => 'Item removed from cart successfully'
        ]);
    }

    public function clear(Request $request)
    {
        $query = Cart::query();

        if (auth()->check()) {
            $query->forUser(auth()->id());
        } elseif ($request->session_id) {
            $query->forSession($request->session_id);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $query->delete();

        return response()->json([
            'success' => true,
            'message' => 'Cart cleared successfully'
        ]);
    }

    public function summary(Request $request)
    {
        $query = Cart::with(['product', 'variant']);

        if (auth()->check()) {
            $query->forUser(auth()->id());
        } elseif ($request->session_id) {
            $query->forSession($request->session_id);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No user or session provided'
            ], 400);
        }

        $cartItems = $query->get();
        $subtotal = $cartItems->sum(function ($item) {
            return $item->quantity * $item->price;
        });

        return response()->json([
            'success' => true,
            'data' => [
                'items_count' => $cartItems->sum('quantity'),
                'subtotal' => $subtotal,
                'subtotal_formatted' => number_format($subtotal, 2),
            ]
        ]);
    }
}
