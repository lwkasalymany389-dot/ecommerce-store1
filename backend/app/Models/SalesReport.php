<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SalesReport extends Model
{
    protected $fillable = [
        'report_date',
        'total_sales',
        'total_orders',
        'total_customers',
        'average_order_value',
        'total_products_sold',
        'total_revenue',
        'total_discount',
        'total_tax',
        'total_shipping',
        'completed_orders',
        'pending_orders',
        'cancelled_orders',
        'refunded_orders',
    ];

    protected $casts = [
        'report_date' => 'date',
        'total_sales' => 'decimal:2',
        'average_order_value' => 'decimal:2',
        'total_revenue' => 'decimal:2',
        'total_discount' => 'decimal:2',
        'total_tax' => 'decimal:2',
        'total_shipping' => 'decimal:2',
    ];
}
