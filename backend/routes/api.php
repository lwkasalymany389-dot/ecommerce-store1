<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\WishlistController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\CouponController;
use App\Http\Controllers\Api\SalesReportController;
use App\Http\Controllers\Api\ProductAnalyticsController;
use App\Http\Controllers\Api\LoyaltyPointsController;
use App\Http\Controllers\Api\ReferralController;
use App\Http\Controllers\Api\ProductComparisonController;
use App\Http\Controllers\Api\ActivityLogController;
use App\Http\Controllers\Api\BackupController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\PaymentGatewayController;
use App\Http\Controllers\Api\EmailTemplateController;
use App\Http\Controllers\Api\ShippingMethodController;
use App\Http\Controllers\Api\ChatController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\AdvertisementController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::group([], function () {

    // Authentication routes
    Route::post('auth/register', [AuthController::class, 'register']);
    Route::post('auth/login', [AuthController::class, 'login']);

    // Products routes
    Route::get('products', [ProductController::class, 'index']);
    Route::get('products/featured', [ProductController::class, 'featured']);
    Route::get('products/latest', [ProductController::class, 'latest']);
    Route::get('products/search', [ProductController::class, 'search']);
    Route::get('products/brands', [ProductController::class, 'brands']);
    Route::get('products/category/{slug}', [ProductController::class, 'byCategory']);
    Route::get('products/{slug}', [ProductController::class, 'show']);

    // Admin products routes (temporarily public for testing)
    Route::get('admin/products', [ProductController::class, 'adminIndex']);

    // Admin products routes
    Route::get('products/low-stock', [ProductController::class, 'lowStock']);
    Route::get('products/out-of-stock', [ProductController::class, 'outOfStock']);
    
    // Product analytics routes (public)
    Route::post('analytics/view', [ProductAnalyticsController::class, 'trackView']);
    Route::post('analytics/add-to-cart', [ProductAnalyticsController::class, 'trackAddToCart']);
    Route::post('analytics/add-to-wishlist', [ProductAnalyticsController::class, 'trackAddToWishlist']);
    
    // Categories routes
    Route::get('categories', [CategoryController::class, 'index']);
    Route::get('categories/tree', [CategoryController::class, 'tree']);
    Route::get('categories/featured', [CategoryController::class, 'featured']);
    Route::get('categories/{slug}', [CategoryController::class, 'show']);
    
    // Reviews routes (public)
    Route::get('products/{productId}/reviews', [ReviewController::class, 'index']);
    Route::post('reviews/{id}/helpful', [ReviewController::class, 'helpful']);
    
    // Advertisements routes (public)
    Route::get('advertisements', [AdvertisementController::class, 'getActiveAdvertisements']);
    
    // Coupons routes (public)
    Route::get('coupons/public', [CouponController::class, 'publicIndex']);
    Route::post('coupons/validate', [CouponController::class, 'validateCoupon']);

    // Cart routes (public - for both authenticated and guest users)
    Route::get('cart', [CartController::class, 'index']);
    Route::post('cart/add', [CartController::class, 'add']);
    Route::put('cart/{id}', [CartController::class, 'update']);
    Route::delete('cart/{id}', [CartController::class, 'remove']);
    Route::delete('cart', [CartController::class, 'clear']);
    Route::get('cart/summary', [CartController::class, 'summary']);
    
    // Wishlist routes (public - for both authenticated and guest users)
    Route::get('wishlist', [WishlistController::class, 'index']);
    Route::post('wishlist/add', [WishlistController::class, 'add']);
    Route::delete('wishlist/{productId}', [WishlistController::class, 'remove']);
    Route::post('wishlist/toggle', [WishlistController::class, 'toggle']);
    Route::delete('wishlist', [WishlistController::class, 'clear']);
    Route::get('wishlist/check', [WishlistController::class, 'check']);
    Route::get('wishlist/count', [WishlistController::class, 'count']);
    
    // Protected routes (require authentication)
    Route::middleware('auth:api')->group(function () {
        
        // Authentication routes
        Route::post('auth/logout', [AuthController::class, 'logout']);
        Route::post('auth/refresh', [AuthController::class, 'refresh']);
        Route::get('auth/profile', [AuthController::class, 'profile']);
        Route::put('auth/profile', [AuthController::class, 'updateProfile']);
        Route::post('auth/change-password', [AuthController::class, 'changePassword']);
        
        // Orders routes
        Route::get('orders', [OrderController::class, 'index']);
        Route::post('orders', [OrderController::class, 'store']);
        Route::get('orders/{orderNumber}', [OrderController::class, 'show']);
        Route::post('orders/{orderNumber}/cancel', [OrderController::class, 'cancel']);
        Route::get('orders/{orderNumber}/track', [OrderController::class, 'track']);
        
        // Reviews routes (protected)
        Route::post('reviews', [ReviewController::class, 'store']);
        Route::put('reviews/{id}', [ReviewController::class, 'update']);
        Route::delete('reviews/{id}', [ReviewController::class, 'destroy']);
        Route::get('reviews/user', [ReviewController::class, 'userReviews']);
        
        // Loyalty points routes (protected)
        Route::get('loyalty-points', [LoyaltyPointsController::class, 'index']);
        Route::get('loyalty-points/transactions', [LoyaltyPointsController::class, 'transactions']);
        Route::post('loyalty-points/redeem', [LoyaltyPointsController::class, 'redeem']);
        Route::post('loyalty-points/calculate', [LoyaltyPointsController::class, 'calculatePoints']);
        
        // Referral routes (protected)
        Route::get('referrals/generate', [ReferralController::class, 'generateReferralCode']);
        Route::post('referrals/validate', [ReferralController::class, 'validateReferralCode']);
        Route::post('referrals/apply', [ReferralController::class, 'applyReferral']);
        Route::get('referrals/my', [ReferralController::class, 'myReferrals']);
        
        // Product comparison routes (protected)
        Route::get('comparisons', [ProductComparisonController::class, 'index']);
        Route::post('comparisons/add', [ProductComparisonController::class, 'add']);
        Route::delete('comparisons/{productId}', [ProductComparisonController::class, 'remove']);
        Route::delete('comparisons', [ProductComparisonController::class, 'clear']);
        Route::get('comparisons/compare', [ProductComparisonController::class, 'compare']);
        
        // Notification routes
        Route::get('notifications', [NotificationController::class, 'index']);
        Route::get('notifications/{id}', [NotificationController::class, 'show']);
        Route::put('notifications/{id}/read', [NotificationController::class, 'markAsRead']);
        Route::put('notifications/{id}/unread', [NotificationController::class, 'markAsUnread']);
        Route::put('notifications/read-all', [NotificationController::class, 'markAllAsRead']);
        Route::delete('notifications/{id}', [NotificationController::class, 'delete']);
        Route::delete('notifications', [NotificationController::class, 'deleteAll']);
        Route::get('notifications/unread-count', [NotificationController::class, 'unreadCount']);
        
        // Chat routes
        Route::get('chats', [ChatController::class, 'index']);
        Route::get('chats/{id}', [ChatController::class, 'show']);
        Route::post('chats', [ChatController::class, 'store']);
        Route::post('chats/{id}/messages', [ChatController::class, 'sendMessage']);
        Route::put('chats/{chatId}/read', [ChatController::class, 'markAsRead']);
        Route::put('chats/{id}/close', [ChatController::class, 'closeChat']);
        Route::put('chats/{id}/assign', [ChatController::class, 'assignAdmin']);
    });
});

// Admin routes (require authentication and admin role)
Route::prefix('admin')->middleware(['auth:api'])->group(function () {
    // Admin product management
    Route::get('products', [ProductController::class, 'adminIndex']);
    Route::post('products', [ProductController::class, 'store']);
    Route::post('products/{id}', [ProductController::class, 'update']);
    Route::put('products/{id}', [ProductController::class, 'update']);
    Route::post('products/{id}/image', [ProductController::class, 'updateImage']);
    Route::delete('products/{id}', [ProductController::class, 'destroy']);
    Route::get('products/trashed', [ProductController::class, 'trashed']);
    Route::post('products/{id}/restore', [ProductController::class, 'restore']);
    Route::delete('products/{id}/force', [ProductController::class, 'forceDelete']);
    Route::post('products/restore-from-logs', [ProductController::class, 'restoreFromLogs']);
    
    // Admin dashboard routes
    Route::get('dashboard/stats', [SalesReportController::class, 'dashboardStats']);

    // Sales reports routes
    Route::get('sales-reports', [SalesReportController::class, 'index']);
    Route::get('reports', [SalesReportController::class, 'index']);
    Route::post('sales-reports/generate', [SalesReportController::class, 'generateDailyReport']);
    
    // Product analytics routes (admin)
    Route::get('analytics/product/{productId}', [ProductAnalyticsController::class, 'getProductAnalytics']);
    Route::get('analytics/best-sellers', [ProductAnalyticsController::class, 'getBestSellers']);
    Route::get('analytics/top-viewed', [ProductAnalyticsController::class, 'getTopViewed']);
    
    // Activity log routes (admin)
    Route::get('activity-logs', [ActivityLogController::class, 'index']);
    Route::get('activity-logs/{id}', [ActivityLogController::class, 'show']);
    Route::get('activity-logs/modules', [ActivityLogController::class, 'modules']);
    Route::get('activity-logs/actions', [ActivityLogController::class, 'actions']);
    Route::get('activity-logs/stats', [ActivityLogController::class, 'stats']);
    
    // Backup routes (admin)
    Route::get('backups', [BackupController::class, 'index']);
    Route::post('backups', [BackupController::class, 'create']);
    Route::get('backups/{id}/download', [BackupController::class, 'download']);
    Route::delete('backups/{id}', [BackupController::class, 'delete']);
    Route::get('backups/stats', [BackupController::class, 'stats']);
    
    // Payment gateway routes (admin)
    Route::get('payment-gateways', [PaymentGatewayController::class, 'index']);
    Route::get('payment-gateways/{id}', [PaymentGatewayController::class, 'show']);
    Route::post('payment-gateways', [PaymentGatewayController::class, 'store']);
    Route::put('payment-gateways/{id}', [PaymentGatewayController::class, 'update']);
    Route::delete('payment-gateways/{id}', [PaymentGatewayController::class, 'destroy']);
    Route::put('payment-gateways/{id}/toggle', [PaymentGatewayController::class, 'toggleActive']);
    Route::get('payment-gateways/active', [PaymentGatewayController::class, 'getActiveGateways']);
    
    // Email template routes (admin)
    Route::get('email-templates', [EmailTemplateController::class, 'index']);
    Route::get('email-templates/{id}', [EmailTemplateController::class, 'show']);
    Route::post('email-templates', [EmailTemplateController::class, 'store']);
    Route::put('email-templates/{id}', [EmailTemplateController::class, 'update']);
    Route::delete('email-templates/{id}', [EmailTemplateController::class, 'destroy']);
    Route::put('email-templates/{id}/toggle', [EmailTemplateController::class, 'toggleActive']);
    Route::get('email-templates/slug/{slug}', [EmailTemplateController::class, 'getBySlug']);
    
    // Shipping method routes (admin)
    Route::get('shipping-methods', [ShippingMethodController::class, 'index']);
    Route::get('shipping-methods/{id}', [ShippingMethodController::class, 'show']);
    Route::post('shipping-methods', [ShippingMethodController::class, 'store']);
    Route::put('shipping-methods/{id}', [ShippingMethodController::class, 'update']);
    Route::delete('shipping-methods/{id}', [ShippingMethodController::class, 'destroy']);
    Route::put('shipping-methods/{id}/toggle', [ShippingMethodController::class, 'toggleActive']);
    Route::post('shipping-methods/{id}/calculate', [ShippingMethodController::class, 'calculatePrice']);
    Route::get('shipping-methods/active', [ShippingMethodController::class, 'getActiveMethods']);
    
    // Media routes (admin)
    Route::get('media', [MediaController::class, 'index']);
    Route::get('media/{id}', [MediaController::class, 'show']);
    Route::post('media', [MediaController::class, 'store']);
    Route::delete('media/{id}', [MediaController::class, 'destroy']);
    Route::get('media/images', [MediaController::class, 'getImages']);
    Route::get('media/videos', [MediaController::class, 'getVideos']);
    Route::get('media/documents', [MediaController::class, 'getDocuments']);
    
    // Admin product management
    Route::get('products', [ProductController::class, 'adminIndex']);
    Route::post('products', [ProductController::class, 'store']);
    Route::post('products/{id}', [ProductController::class, 'update']);
    Route::put('products/{id}', [ProductController::class, 'update']);
    Route::post('products/{id}/image', [ProductController::class, 'updateImage']);
    Route::delete('products/{id}', [ProductController::class, 'destroy']);
    Route::get('products/trashed', [ProductController::class, 'trashed']);
    Route::post('products/{id}/restore', [ProductController::class, 'restore']);
    Route::delete('products/{id}/force', [ProductController::class, 'forceDelete']);
    Route::post('products/restore-from-logs', [ProductController::class, 'restoreFromLogs']);

    // Admin category management
    Route::post('categories', [CategoryController::class, 'store']);
    Route::post('categories/{id}', [CategoryController::class, 'update']);
    Route::delete('categories/{id}', [CategoryController::class, 'destroy']);
    
    // Admin advertisement management
    Route::get('advertisements', [AdvertisementController::class, 'index']);
    Route::post('advertisements', [AdvertisementController::class, 'store']);
    Route::post('advertisements/{id}', [AdvertisementController::class, 'update']);
    Route::delete('advertisements/{id}', [AdvertisementController::class, 'destroy']);
    
    // Admin order management
    Route::get('orders/all', [OrderController::class, 'adminOrders']);
    Route::put('orders/{id}/status', [OrderController::class, 'updateStatus']);
    
    // Admin review management
    Route::get('reviews', [ReviewController::class, 'adminIndex']);
    Route::put('reviews/{id}/approve', [ReviewController::class, 'approve']);
    Route::put('reviews/{id}/reject', [ReviewController::class, 'reject']);
    Route::delete('reviews/{id}', [ReviewController::class, 'destroy']);
    
    // Admin user management
    Route::get('users', [AuthController::class, 'getUsers']);
    Route::post('users', [AuthController::class, 'createUser']);
    Route::put('users/{id}', [AuthController::class, 'updateUser']);
    Route::delete('users/{id}', [AuthController::class, 'deleteUser']);
    
    // Admin coupon management
    Route::get('coupons', [CouponController::class, 'index']);
    Route::post('coupons', [CouponController::class, 'store']);
    Route::put('coupons/{id}', [CouponController::class, 'update']);
    Route::delete('coupons/{id}', [CouponController::class, 'destroy']);
    
    // Admin settings management
    Route::get('settings', [AuthController::class, 'getSettings']);
    Route::put('settings', [AuthController::class, 'updateSettings']);
});

// Fallback route
Route::fallback(function () {
    return response()->json([
        'success' => false,
        'message' => 'API endpoint not found'
    ], 404);
});
