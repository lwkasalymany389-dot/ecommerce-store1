<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CustomerAnalytics extends Model
{
    protected $fillable = [
        'user_id',
        'date',
        'page_views',
        'products_viewed',
        'add_to_cart',
        'add_to_wishlist',
        'orders_placed',
        'total_spent',
        'products_purchased',
        'favorite_category',
        'average_order_value',
    ];

    protected $casts = [
        'date' => 'date',
        'page_views' => 'integer',
        'products_viewed' => 'integer',
        'add_to_cart' => 'integer',
        'add_to_wishlist' => 'integer',
        'orders_placed' => 'integer',
        'total_spent' => 'decimal:2',
        'products_purchased' => 'integer',
        'average_order_value' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId);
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
