<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductAnalytics extends Model
{
    protected $fillable = [
        'product_id',
        'date',
        'views',
        'add_to_cart',
        'add_to_wishlist',
        'sales',
        'revenue',
        'unique_visitors',
        'conversion_rate',
    ];

    protected $casts = [
        'date' => 'date',
        'views' => 'integer',
        'add_to_cart' => 'integer',
        'add_to_wishlist' => 'integer',
        'sales' => 'integer',
        'revenue' => 'decimal:2',
        'unique_visitors' => 'integer',
        'conversion_rate' => 'decimal:2',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function scopeForProduct($query, $productId)
    {
        return $query->where('product_id', $productId);
    }

    public function scopeForDate($query, $date)
    {
        return $query->where('date', $date);
    }

    public function scopeForPeriod($query, $startDate, $endDate)
    {
        return $query->whereBetween('date', [$startDate, $endDate]);
    }
}
