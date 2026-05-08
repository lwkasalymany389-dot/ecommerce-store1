<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProductAnalytics;
use App\Models\Product;
use Carbon\Carbon;

class ProductAnalyticsController extends Controller
{
    public function trackView(Request $request)
    {
        $productId = $request->product_id;
        $date = Carbon::now()->toDateString();

        $analytics = ProductAnalytics::updateOrCreate(
            [
                'product_id' => $productId,
                'date' => $date
            ],
            [
                'views' => \DB::raw('views + 1'),
                'unique_visitors' => \DB::raw('unique_visitors + 1'),
            ]
        );

        return response()->json([
            'success' => true,
            'data' => [
                'analytics' => $analytics
            ]
        ]);
    }

    public function trackAddToCart(Request $request)
    {
        $productId = $request->product_id;
        $date = Carbon::now()->toDateString();

        $analytics = ProductAnalytics::updateOrCreate(
            [
                'product_id' => $productId,
                'date' => $date
            ],
            [
                'add_to_cart' => \DB::raw('add_to_cart + 1'),
            ]
        );

        return response()->json([
            'success' => true,
            'data' => [
                'analytics' => $analytics
            ]
        ]);
    }

    public function trackAddToWishlist(Request $request)
    {
        $productId = $request->product_id;
        $date = Carbon::now()->toDateString();

        $analytics = ProductAnalytics::updateOrCreate(
            [
                'product_id' => $productId,
                'date' => $date
            ],
            [
                'add_to_wishlist' => \DB::raw('add_to_wishlist + 1'),
            ]
        );

        return response()->json([
            'success' => true,
            'data' => [
                'analytics' => $analytics
            ]
        ]);
    }

    public function trackSale(Request $request)
    {
        $productId = $request->product_id;
        $quantity = $request->quantity ?? 1;
        $revenue = $request->revenue ?? 0;
        $date = Carbon::now()->toDateString();

        $analytics = ProductAnalytics::updateOrCreate(
            [
                'product_id' => $productId,
                'date' => $date
            ],
            [
                'sales' => \DB::raw('sales + ' . $quantity),
                'revenue' => \DB::raw('revenue + ' . $revenue),
            ]
        );

        // Update conversion rate
        $analytics->conversion_rate = $analytics->add_to_cart > 0 
            ? ($analytics->sales / $analytics->add_to_cart) * 100 
            : 0;
        $analytics->save();

        return response()->json([
            'success' => true,
            'data' => [
                'analytics' => $analytics
            ]
        ]);
    }

    public function getProductAnalytics(Request $request, $productId)
    {
        $period = $request->get('period', '7days'); // 7days, 30days, 90days
        $startDate = Carbon::now()->subDays($period === '7days' ? 7 : ($period === '30days' ? 30 : 90));

        $analytics = ProductAnalytics::forProduct($productId)
            ->forPeriod($startDate->toDateString(), Carbon::now()->toDateString())
            ->orderBy('date', 'asc')
            ->get();

        $summary = [
            'total_views' => $analytics->sum('views'),
            'total_add_to_cart' => $analytics->sum('add_to_cart'),
            'total_add_to_wishlist' => $analytics->sum('add_to_wishlist'),
            'total_sales' => $analytics->sum('sales'),
            'total_revenue' => $analytics->sum('revenue'),
            'total_unique_visitors' => $analytics->sum('unique_visitors'),
            'average_conversion_rate' => $analytics->avg('conversion_rate'),
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'analytics' => $analytics,
                'summary' => $summary
            ]
        ]);
    }

    public function getBestSellers(Request $request)
    {
        $period = $request->get('period', '30days'); // 7days, 30days, 90days
        $startDate = Carbon::now()->subDays($period === '7days' ? 7 : ($period === '30days' ? 30 : 90));

        $bestSellers = ProductAnalytics::forPeriod($startDate->toDateString(), Carbon::now()->toDateString())
            ->selectRaw('product_id, SUM(sales) as total_sales, SUM(revenue) as total_revenue')
            ->groupBy('product_id')
            ->orderByDesc('total_sales')
            ->limit($request->get('limit', 10))
            ->with('product')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'best_sellers' => $bestSellers
            ]
        ]);
    }

    public function getTopViewed(Request $request)
    {
        $period = $request->get('period', '30days'); // 7days, 30days, 90days
        $startDate = Carbon::now()->subDays($period === '7days' ? 7 : ($period === '30days' ? 30 : 90));

        $topViewed = ProductAnalytics::forPeriod($startDate->toDateString(), Carbon::now()->toDateString())
            ->selectRaw('product_id, SUM(views) as total_views')
            ->groupBy('product_id')
            ->orderByDesc('total_views')
            ->limit($request->get('limit', 10))
            ->with('product')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'top_viewed' => $topViewed
            ]
        ]);
    }
}
