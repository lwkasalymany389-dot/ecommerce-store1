<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewController extends Controller
{
    public function index($productId, Request $request)
    {
        $validator = Validator::make($request->all(), [
            'rating' => 'nullable|integer|min:1|max:5',
            'sort_by' => 'nullable|in:created_at,rating,helpful_count',
            'sort_order' => 'nullable|in:asc,desc',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $query = Review::with(['user'])
            ->where('product_id', $productId)
            ->approved();

        if ($request->rating) {
            $query->byRating($request->rating);
        }

        $sortBy = $request->sort_by ?? 'created_at';
        $sortOrder = $request->sort_order ?? 'desc';

        if (in_array($sortBy, ['created_at', 'rating', 'helpful_count'])) {
            $query->orderBy($sortBy, $sortOrder);
        }

        $reviews = $query->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data' => [
                'reviews' => $reviews->items(),
                'pagination' => [
                    'current_page' => $reviews->currentPage(),
                    'last_page' => $reviews->lastPage(),
                    'per_page' => $reviews->perPage(),
                    'total' => $reviews->total(),
                    'from' => $reviews->firstItem(),
                    'to' => $reviews->lastItem(),
                ],
                'rating_distribution' => Review::getRatingDistribution($productId),
                'average_rating' => Review::where('product_id', $productId)->approved()->avg('rating') ?? 0,
                'total_reviews' => Review::where('product_id', $productId)->approved()->count(),
            ]
        ]);
    }

    public function store(Request $request)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
            'order_item_id' => 'nullable|exists:order_items,id',
            'rating' => 'required|integer|min:1|max:5',
            'title' => 'nullable|string|max:255',
            'content' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        // Check if user has already reviewed this product
        $existingReview = Review::where('user_id', auth()->id())
            ->where('product_id', $request->product_id)
            ->first();

        if ($existingReview) {
            return response()->json([
                'success' => false,
                'message' => 'You have already reviewed this product'
            ], 422);
        }

        // If order_item_id is provided, validate it
        if ($request->order_item_id) {
            $orderItem = OrderItem::findOrFail($request->order_item_id);
            
            if ($orderItem->product_id !== $request->product_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order item does not belong to this product'
                ], 422);
            }

            if ($orderItem->user_id !== auth()->id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order item does not belong to you'
                ], 422);
            }

            if (!$orderItem->can_review) {
                return response()->json([
                    'success' => false,
                    'message' => 'You cannot review this order item'
                ], 422);
            }
        }

        $review = Review::create([
            'user_id' => auth()->id(),
            'product_id' => $request->product_id,
            'order_item_id' => $request->order_item_id,
            'rating' => $request->rating,
            'title' => $request->title,
            'content' => $request->content,
            'is_verified' => $request->order_item_id ? true : false,
            'is_approved' => true, // Auto-approve for now
        ]);

        // Update product rating
        $review->product->updateRating();

        return response()->json([
            'success' => true,
            'message' => 'Review submitted successfully',
            'data' => [
                'review' => $review->load(['user'])
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $validator = Validator::make($request->all(), [
            'rating' => 'required|integer|min:1|max:5',
            'title' => 'nullable|string|max:255',
            'content' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $review = Review::where('id', $id)
            ->where('user_id', auth()->id())
            ->first();

        if (!$review) {
            return response()->json([
                'success' => false,
                'message' => 'Review not found'
            ], 404);
        }

        $review->update($request->all());

        // Update product rating
        $review->product->updateRating();

        return response()->json([
            'success' => true,
            'message' => 'Review updated successfully',
            'data' => [
                'review' => $review->load(['user'])
            ]
        ]);
    }

    public function destroy($id)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $review = Review::where('id', $id)
            ->where('user_id', auth()->id())
            ->first();

        if (!$review) {
            return response()->json([
                'success' => false,
                'message' => 'Review not found'
            ], 404);
        }

        $product = $review->product;
        $review->delete();

        // Update product rating
        $product->updateRating();

        return response()->json([
            'success' => true,
            'message' => 'Review deleted successfully'
        ]);
    }

    public function helpful($id)
    {
        $review = Review::findOrFail($id);
        $review->incrementHelpful();

        return response()->json([
            'success' => true,
            'message' => 'Review marked as helpful',
            'data' => [
                'helpful_count' => $review->helpful_count
            ]
        ]);
    }

    public function userReviews(Request $request)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $reviews = Review::with(['product', 'orderItem'])
            ->where('user_id', auth()->id())
            ->latest()
            ->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data' => [
                'reviews' => $reviews->items(),
                'pagination' => [
                    'current_page' => $reviews->currentPage(),
                    'last_page' => $reviews->lastPage(),
                    'per_page' => $reviews->perPage(),
                    'total' => $reviews->total(),
                    'from' => $reviews->firstItem(),
                    'to' => $reviews->lastItem(),
                ]
            ]
        ]);
    }

    public function adminIndex(Request $request)
    {
        $query = Review::with(['user', 'product']);

        if ($request->status) {
            if ($request->status === 'approved') {
                $query->where('is_approved', true);
            } elseif ($request->status === 'pending') {
                $query->where('is_approved', false);
            }
        }

        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('content', 'like', '%' . $request->search . '%');
            });
        }

        $reviews = $query->latest()->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data' => [
                'reviews' => $reviews->items(),
                'pagination' => [
                    'current_page' => $reviews->currentPage(),
                    'last_page' => $reviews->lastPage(),
                    'per_page' => $reviews->perPage(),
                    'total' => $reviews->total(),
                    'from' => $reviews->firstItem(),
                    'to' => $reviews->lastItem(),
                ]
            ]
        ]);
    }

    public function approve($id)
    {
        $review = Review::findOrFail($id);
        $review->update(['is_approved' => true]);

        $review->product->updateRating();

        return response()->json([
            'success' => true,
            'message' => 'Review approved successfully'
        ]);
    }

    public function reject($id)
    {
        $review = Review::findOrFail($id);
        $review->update(['is_approved' => false]);

        $review->product->updateRating();

        return response()->json([
            'success' => true,
            'message' => 'Review rejected successfully'
        ]);
    }
}
