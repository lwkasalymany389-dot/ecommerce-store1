<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function index()
    {
        $coupons = Coupon::all();

        return response()->json([
            'success' => true,
            'data' => [
                'coupons' => $coupons
            ]
        ]);
    }

    public function publicIndex()
    {
        $coupons = Coupon::where('is_active', true)
            ->where(function ($query) {
                $query->whereNull('end_date')
                      ->orWhere('end_date', '>', now());
            })
            ->where(function ($query) {
                $query->whereNull('start_date')
                      ->orWhere('start_date', '<=', now());
            })
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'coupons' => $coupons
            ]
        ]);
    }

    public function validateCoupon(Request $request)
    {
        $request->validate([
            'code' => 'required|string',
            'subtotal' => 'required|numeric|min:0'
        ]);

        $coupon = Coupon::where('code', strtoupper($request->code))
            ->where('is_active', true)
            ->first();

        if (!$coupon) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid coupon code'
            ], 404);
        }

        // Check if coupon is expired
        if ($coupon->end_date && $coupon->end_date->isPast()) {
            return response()->json([
                'success' => false,
                'message' => 'Coupon has expired'
            ], 400);
        }

        // Check if coupon has not started yet
        if ($coupon->start_date && $coupon->start_date->isFuture()) {
            return response()->json([
                'success' => false,
                'message' => 'Coupon is not yet valid'
            ], 400);
        }

        // Check minimum amount requirement
        if ($coupon->minimum_amount && $request->subtotal < $coupon->minimum_amount) {
            return response()->json([
                'success' => false,
                'message' => 'Minimum order amount not met',
                'minimum_amount' => $coupon->minimum_amount
            ], 400);
        }

        // Check usage limit
        if ($coupon->usage_limit && $coupon->usage_count >= $coupon->usage_limit) {
            return response()->json([
                'success' => false,
                'message' => 'Coupon usage limit reached'
            ], 400);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'coupon' => $coupon
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'code' => 'required|string|max:255|unique:coupons',
            'name_ar' => 'nullable|string|max:255',
            'name_en' => 'nullable|string|max:255',
            'name' => 'nullable|string|max:255',
            'description_ar' => 'nullable|string',
            'description_en' => 'nullable|string',
            'description' => 'nullable|string',
            'type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric|min:0',
            'minimum_amount' => 'nullable|numeric|min:0',
            'maximum_discount' => 'nullable|numeric|min:0',
            'usage_limit' => 'nullable|integer|min:1',
            'user_usage_limit' => 'nullable|integer|min:1',
            'end_date' => 'nullable|date|after:now',
            'start_date' => 'nullable|date|after:now',
            'free_shipping' => 'nullable|boolean',
            'category_ids' => 'nullable|array',
            'product_ids' => 'nullable|array',
            'exclude_category_ids' => 'nullable|array',
            'exclude_product_ids' => 'nullable|array',
            'first_order_only' => 'nullable|boolean',
            'minimum_quantity' => 'nullable|integer|min:1',
        ]);

        $coupon = Coupon::create([
            'code' => strtoupper($request->code),
            'name_ar' => $request->name_ar,
            'name_en' => $request->name_en,
            'name' => $request->name,
            'description_ar' => $request->description_ar,
            'description_en' => $request->description_en,
            'description' => $request->description,
            'type' => $request->type,
            'value' => $request->value,
            'minimum_amount' => $request->minimum_amount,
            'max_discount_amount' => $request->maximum_discount,
            'usage_limit' => $request->usage_limit,
            'user_usage_limit' => $request->user_usage_limit,
            'end_date' => $request->expires_at,
            'start_date' => $request->starts_at,
            'free_shipping' => $request->free_shipping ?? false,
            'category_ids' => $request->category_ids,
            'product_ids' => $request->product_ids,
            'exclude_category_ids' => $request->exclude_category_ids,
            'exclude_product_ids' => $request->exclude_product_ids,
            'first_order_only' => $request->first_order_only ?? false,
            'minimum_quantity' => $request->minimum_quantity ?? 1,
            'is_active' => true,
            'usage_count' => 0,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'coupon' => $coupon,
            ]
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $coupon = Coupon::findOrFail($id);

        $request->validate([
            'code' => 'required|string|max:255|unique:coupons,code,' . $id,
            'name_ar' => 'nullable|string|max:255',
            'name_en' => 'nullable|string|max:255',
            'name' => 'nullable|string|max:255',
            'description_ar' => 'nullable|string',
            'description_en' => 'nullable|string',
            'description' => 'nullable|string',
            'type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric|min:0',
            'minimum_amount' => 'nullable|numeric|min:0',
            'maximum_discount' => 'nullable|numeric|min:0',
            'usage_limit' => 'nullable|integer|min:1',
            'user_usage_limit' => 'nullable|integer|min:1',
            'end_date' => 'nullable|date',
            'start_date' => 'nullable|date',
            'free_shipping' => 'nullable|boolean',
            'category_ids' => 'nullable|array',
            'product_ids' => 'nullable|array',
            'exclude_category_ids' => 'nullable|array',
            'exclude_product_ids' => 'nullable|array',
            'first_order_only' => 'nullable|boolean',
            'minimum_quantity' => 'nullable|integer|min:1',
            'is_active' => 'nullable|boolean',
        ]);

        $coupon->update([
            'code' => strtoupper($request->code),
            'name_ar' => $request->name_ar,
            'name_en' => $request->name_en,
            'name' => $request->name,
            'description_ar' => $request->description_ar,
            'description_en' => $request->description_en,
            'description' => $request->description,
            'type' => $request->type,
            'value' => $request->value,
            'minimum_amount' => $request->minimum_amount,
            'max_discount_amount' => $request->maximum_discount,
            'usage_limit' => $request->usage_limit,
            'user_usage_limit' => $request->user_usage_limit,
            'end_date' => $request->expires_at,
            'start_date' => $request->starts_at,
            'free_shipping' => $request->free_shipping ?? false,
            'category_ids' => $request->category_ids,
            'product_ids' => $request->product_ids,
            'exclude_category_ids' => $request->exclude_category_ids,
            'exclude_product_ids' => $request->exclude_product_ids,
            'first_order_only' => $request->first_order_only ?? false,
            'minimum_quantity' => $request->minimum_quantity ?? 1,
            'is_active' => $request->is_active ?? true,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'coupon' => $coupon,
            ]
        ]);
    }

    public function destroy($id)
    {
        $coupon = Coupon::findOrFail($id);
        $coupon->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Coupon deleted successfully',
            ]
        ]);
    }
}
