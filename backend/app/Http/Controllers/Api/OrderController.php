<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Cart;
use App\Models\Product;
use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $query = Order::with(['items.product', 'items.variant'])
            ->forUser(auth()->id());

        if ($request->status) {
            $query->byStatus($request->status);
        }

        $orders = $query->latest()->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data' => [
                'orders' => $orders->items(),
                'pagination' => [
                    'current_page' => $orders->currentPage(),
                    'last_page' => $orders->lastPage(),
                    'per_page' => $orders->perPage(),
                    'total' => $orders->total(),
                    'from' => $orders->firstItem(),
                    'to' => $orders->lastItem(),
                ]
            ]
        ]);
    }

    public function adminOrders(Request $request)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $query = Order::with(['items.product', 'items.variant', 'user']);

        if ($request->status) {
            $query->byStatus($request->status);
        }

        $orders = $query->latest()->paginate($request->per_page ?? 50);

        return response()->json([
            'success' => true,
            'data' => [
                'orders' => $orders->items(),
                'pagination' => [
                    'current_page' => $orders->currentPage(),
                    'last_page' => $orders->lastPage(),
                    'per_page' => $orders->perPage(),
                    'total' => $orders->total(),
                    'from' => $orders->firstItem(),
                    'to' => $orders->lastItem(),
                ]
            ]
        ]);
    }

    public function show($orderNumber)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $order = Order::with([
            'items.product',
            'items.variant',
            'user'
        ])
        ->where('order_number', $orderNumber)
        ->forUser(auth()->id())
        ->first();

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'order' => $order
            ]
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled'
        ]);

        $order = Order::findOrFail($id);
        $oldStatus = $order->status;
        $order->update([
            'status' => $request->status
        ]);

        // Send notification to user if status changed
        if ($oldStatus !== $request->status) {
            $locale = app()->getLocale();
            if ($locale === 'ar') {
                \App\Models\Notification::createForUser(
                    $order->user_id,
                    'تحديث حالة الطلب',
                    "تم تحديث حالة طلبك #{$order->order_number} من {$oldStatus} إلى {$request->status}.",
                    'order_status_changed',
                    [
                        'order_number' => $order->order_number,
                        'order_id' => $order->id,
                        'old_status' => $oldStatus,
                        'new_status' => $request->status,
                    ]
                );
            } else {
                \App\Models\Notification::createForUser(
                    $order->user_id,
                    'Order Status Updated',
                    "Your order #{$order->order_number} status has been updated from {$oldStatus} to {$request->status}.",
                    'order_status_changed',
                    [
                        'order_number' => $order->order_number,
                        'order_id' => $order->id,
                        'old_status' => $oldStatus,
                        'new_status' => $request->status,
                    ]
                );
            }
        }

        return response()->json([
            'success' => true,
            'data' => [
                'order' => $order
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
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.variant_id' => 'nullable|exists:product_variants,id',
            'items.*.quantity' => 'required|integer|min:1',
            'shipping_address' => 'required|string|max:500',
            'city' => 'required|string|max:100',
            'country' => 'required|string|max:100',
            'phone' => 'required|string|max:20',
            'postal_code' => 'nullable|string|max:20',
            'coupon_code' => 'nullable|string|exists:coupons,code',
            'notes' => 'nullable|string|max:1000',
            'payment_method' => 'required|in:cod,card,paypal',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        return DB::transaction(function () use ($request) {
            $subtotal = 0;
            $orderItems = [];

            // Validate items and calculate subtotal
            foreach ($request->items as $itemData) {
                $product = Product::findOrFail($itemData['product_id']);
                $variant = null;

                if ($itemData['variant_id']) {
                    $variant = ProductVariant::findOrFail($itemData['variant_id']);
                    
                    if ($variant->product_id !== $product->id) {
                        throw new \Exception('Variant does not belong to this product');
                    }

                    if ($variant->quantity < $itemData['quantity']) {
                        throw new \Exception('Not enough stock for variant: ' . $variant->name);
                    }

                    $price = $variant->price;
                } else {
                    if ($product->track_quantity && $product->quantity < $itemData['quantity']) {
                        throw new \Exception('Not enough stock for product: ' . $product->name);
                    }

                    $price = $product->price;
                }

                $itemTotal = $price * $itemData['quantity'];
                $subtotal += $itemTotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_image' => $product->primary_image_url,
                    'quantity' => $itemData['quantity'],
                    'price' => $price,
                    'subtotal' => $itemTotal,
                ];
            }

            // Calculate totals
            $taxAmount = $subtotal * 0.15; // 15% tax
            $shippingAmount = $subtotal >= 200 ? 0 : 20; // Free shipping over 200
            $discountAmount = 0;

            // Apply coupon if provided
            if ($request->coupon_code) {
                $coupon = Coupon::findByCode($request->coupon_code);
                
                if (!$coupon) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Coupon not found'
                    ], 404);
                }
                
                if (!$coupon->isValid(auth()->id(), $subtotal)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Invalid or expired coupon'
                    ], 400);
                }

                $discountAmount = $coupon->calculateDiscount($subtotal);
            }

            $totalAmount = $subtotal + $taxAmount + $shippingAmount - $discountAmount;

            // Generate order number before creating the order
            $orderNumber = 'ORD-' . strtoupper(uniqid()) . '-' . date('Ymd');

            // Create order
            $order = Order::create([
                'user_id' => auth()->id(),
                'order_number' => $orderNumber,
                'status' => 'pending',
                'payment_status' => 'pending',
                'payment_method' => $request->payment_method,
                'subtotal' => $subtotal,
                'tax' => $taxAmount,
                'shipping' => $shippingAmount,
                'discount' => $discountAmount,
                'total' => $totalAmount,
                'shipping_address' => $request->shipping_address,
                'city' => $request->city,
                'country' => $request->country,
                'phone' => $request->phone,
                'postal_code' => $request->postal_code,
                'notes' => $request->notes,
            ]);

            // Create order items
            foreach ($orderItems as $itemData) {
                $order->items()->create($itemData);
            }

            // Record coupon usage if applicable
            if ($request->coupon_code && $discountAmount > 0) {
                $coupon = Coupon::findByCode($request->coupon_code);
                $coupon->recordUsage(auth()->id(), $order->id, $discountAmount);
            }

            // Deduct stock
            $order->deductStock();

            // Clear cart for authenticated user
            Cart::forUser(auth()->id())->delete();

            // Send notification to user
            $locale = app()->getLocale();
            if ($locale === 'ar') {
                \App\Models\Notification::createForUser(
                    auth()->id(),
                    'تم إنشاء الطلب',
                    "تم إنشاء طلبك #{$orderNumber} بنجاح.",
                    'order_created',
                    [
                        'order_number' => $orderNumber,
                        'order_id' => $order->id,
                        'total' => $totalAmount,
                    ]
                );
            } else {
                \App\Models\Notification::createForUser(
                    auth()->id(),
                    'Order Created',
                    "Your order #{$orderNumber} has been created successfully.",
                    'order_created',
                    [
                        'order_number' => $orderNumber,
                        'order_id' => $order->id,
                        'total' => $totalAmount,
                    ]
                );
            }

            return response()->json([
                'success' => true,
                'message' => 'Order created successfully',
                'data' => [
                    'order' => $order->load(['items.product', 'items.variant'])
                ]
            ]);
        });
    }

    public function cancel($orderNumber)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $order = Order::where('order_number', $orderNumber)
            ->forUser(auth()->id())
            ->first();

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        if (!$order->can_cancel) {
            return response()->json([
                'success' => false,
                'message' => 'Order cannot be cancelled'
            ], 422);
        }

        $order->updateStatus('cancelled');
        $order->restoreStock();

        return response()->json([
            'success' => true,
            'message' => 'Order cancelled successfully',
            'data' => [
                'order' => $order
            ]
        ]);
    }

    public function track($orderNumber)
    {
        if (!auth()->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required'
            ], 401);
        }

        $order = Order::where('order_number', $orderNumber)
            ->forUser(auth()->id())
            ->first();

        if (!$order) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        if (!$order->can_track) {
            return response()->json([
                'success' => false,
                'message' => 'Tracking not available for this order'
            ], 422);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'order' => $order,
                'tracking_info' => [
                    'status' => $order->status,
                    'shipped_at' => $order->shipped_at,
                    'delivered_at' => $order->delivered_at,
                    'estimated_delivery' => $order->shipped_at ? $order->shipped_at->addDays(3) : null,
                ]
            ]
        ]);
    }
}
