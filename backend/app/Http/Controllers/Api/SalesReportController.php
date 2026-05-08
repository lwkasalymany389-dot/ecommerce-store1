<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\SalesReport;
use App\Models\Order;
use Carbon\Carbon;

class SalesReportController extends Controller
{
    public function index(Request $request)
    {
        $period = $request->get('period', 'daily'); // daily, weekly, monthly
        $startDate = $request->get('start_date');
        $endDate = $request->get('end_date');

        $query = SalesReport::query();

        if ($startDate && $endDate) {
            $query->whereBetween('report_date', [$startDate, $endDate]);
        } elseif ($period === 'daily') {
            $query->where('report_date', '>=', Carbon::now()->subDays(30));
        } elseif ($period === 'weekly') {
            $query->where('report_date', '>=', Carbon::now()->subWeeks(12));
        } elseif ($period === 'monthly') {
            $query->where('report_date', '>=', Carbon::now()->subMonths(12));
        }

        $reports = $query->orderBy('report_date', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => [
                'reports' => $reports,
                'summary' => $this->calculateSummary($reports)
            ]
        ]);
    }

    public function generateDailyReport(Request $request)
    {
        $date = $request->get('date', Carbon::now()->toDateString());

        $orders = Order::whereDate('created_at', $date)->get();

        $report = SalesReport::updateOrCreate(
            ['report_date' => $date],
            [
                'total_sales' => $orders->count(),
                'total_customers' => $orders->pluck('user_id')->unique()->count(),
                'total_revenue' => $orders->sum('total'),
                'total_discount' => $orders->sum('discount'),
                'total_tax' => $orders->sum('tax'),
                'total_shipping' => $orders->sum('shipping'),
                'completed_orders' => $orders->where('status', 'completed')->count(),
                'pending_orders' => $orders->where('status', 'pending')->count(),
                'cancelled_orders' => $orders->where('status', 'cancelled')->count(),
                'refunded_orders' => $orders->where('status', 'refunded')->count(),
            ]
        );

        // Calculate derived fields
        $report->average_order_value = $orders->count() > 0 ? $orders->sum('total') / $orders->count() : 0;
        $report->total_products_sold = $orders->sum(function ($order) {
            return $order->items->sum('quantity');
        });
        $report->save();

        return response()->json([
            'success' => true,
            'data' => [
                'report' => $report
            ]
        ]);
    }

    public function dashboardStats(Request $request)
    {
        $today = Carbon::now();
        $yesterday = Carbon::now()->subDay();
        $lastWeek = Carbon::now()->subWeek();
        $lastMonth = Carbon::now()->subMonth();

        $todayOrders = Order::whereDate('created_at', $today)->get();
        $yesterdayOrders = Order::whereDate('created_at', $yesterday)->get();
        $weekOrders = Order::where('created_at', '>=', $lastWeek)->get();
        $monthOrders = Order::where('created_at', '>=', $lastMonth)->get();

        return response()->json([
            'success' => true,
            'data' => [
                'today' => [
                    'sales' => $todayOrders->count(),
                    'revenue' => $todayOrders->sum('total'),
                    'orders' => $todayOrders->count(),
                ],
                'yesterday' => [
                    'sales' => $yesterdayOrders->count(),
                    'revenue' => $yesterdayOrders->sum('total'),
                    'orders' => $yesterdayOrders->count(),
                ],
                'week' => [
                    'sales' => $weekOrders->count(),
                    'revenue' => $weekOrders->sum('total'),
                    'orders' => $weekOrders->count(),
                ],
                'month' => [
                    'sales' => $monthOrders->count(),
                    'revenue' => $monthOrders->sum('total'),
                    'orders' => $monthOrders->count(),
                ],
                'growth' => [
                    'daily' => $this->calculateGrowth($todayOrders->sum('total'), $yesterdayOrders->sum('total')),
                    'weekly' => $this->calculateGrowth($weekOrders->sum('total'), $weekOrders->where('created_at', '<', $lastWeek->addDays(7))->sum('total')),
                    'monthly' => $this->calculateGrowth($monthOrders->sum('total'), $monthOrders->where('created_at', '<', $lastMonth->addMonth())->sum('total')),
                ]
            ]
        ]);
    }

    private function calculateSummary($reports)
    {
        return [
            'total_revenue' => $reports->sum('total_revenue'),
            'total_orders' => $reports->sum('total_orders'),
            'total_customers' => $reports->sum('total_customers'),
            'average_order_value' => $reports->avg('average_order_value'),
            'total_products_sold' => $reports->sum('total_products_sold'),
        ];
    }

    private function calculateGrowth($current, $previous)
    {
        if ($previous == 0) return 0;
        return (($current - $previous) / $previous) * 100;
    }
}
