<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name_ar',
        'name_en',
        'name',
        'description_ar',
        'description_en',
        'description',
        'type',
        'value',
        'minimum_amount',
        'maximum_discount',
        'usage_limit',
        'usage_count',
        'user_usage_limit',
        'is_active',
        'starts_at',
        'expires_at',
        'free_shipping',
        'category_ids',
        'product_ids',
        'exclude_category_ids',
        'exclude_product_ids',
        'first_order_only',
        'minimum_quantity',
    ];

    protected $casts = [
        'value' => 'decimal:2',
        'minimum_amount' => 'decimal:2',
        'max_discount_amount' => 'decimal:2',
        'usage_limit' => 'integer',
        'usage_count' => 'integer',
        'user_usage_limit' => 'integer',
        'is_active' => 'boolean',
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'free_shipping' => 'boolean',
        'category_ids' => 'array',
        'product_ids' => 'array',
        'exclude_category_ids' => 'array',
        'exclude_product_ids' => 'array',
        'first_order_only' => 'boolean',
        'minimum_quantity' => 'integer',
    ];

    // Relationships
    public function usage()
    {
        return $this->hasMany(CouponUsage::class);
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeValid($query)
    {
        return $query->active()
            ->where(function ($q) {
                $q->whereNull('start_date')
                  ->orWhere('start_date', '<=', now());
            })
            ->where(function ($q) {
                $q->whereNull('end_date')
                  ->orWhere('end_date', '>', now());
            });
    }

    // Attributes
    public function getFormattedValueAttribute()
    {
        if ($this->type === 'percentage') {
            return $this->value . '%';
        }

        return number_format($this->value, 2);
    }

    public function getIsExpiredAttribute()
    {
        return $this->end_date && $this->end_date->isPast();
    }

    public function getIsNotStartedAttribute()
    {
        return $this->start_date && $this->start_date->isFuture();
    }

    public function getIsUsageLimitReachedAttribute()
    {
        return $this->usage_limit && $this->usage_count >= $this->usage_limit;
    }

    // Methods
    public function isValid($userId = null, $subtotal = 0)
    {
        // Check if coupon is active
        if (!$this->is_active) {
            return false;
        }

        // Check if coupon is expired
        if ($this->is_expired) {
            return false;
        }

        // Check if coupon hasn't started yet
        if ($this->is_not_started) {
            return false;
        }

        // Check if usage limit is reached
        if ($this->is_usage_limit_reached) {
            return false;
        }

        // Check minimum amount requirement
        if ($this->minimum_amount && $subtotal < $this->minimum_amount) {
            return false;
        }

        // Check user usage limit
        if ($userId && $this->user_usage_limit) {
            $userUsageCount = $this->usage()->where('user_id', $userId)->count();
            if ($userUsageCount >= $this->user_usage_limit) {
                return false;
            }
        }

        return true;
    }

    public function calculateDiscount($subtotal)
    {
        if ($this->type === 'percentage') {
            $discount = ($subtotal * $this->value) / 100;
        } else {
            $discount = $this->value;
        }

        // Apply maximum discount limit
        if ($this->max_discount_amount && $discount > $this->max_discount_amount) {
            $discount = $this->max_discount_amount;
        }

        return $discount;
    }

    public function incrementUsage()
    {
        $this->increment('usage_count');
    }

    public function recordUsage($userId, $orderId, $discountAmount)
    {
        $this->usage()->create([
            'user_id' => $userId,
            'order_id' => $orderId,
            'discount_amount' => $discountAmount,
        ]);

        $this->incrementUsage();
    }

    public static function findByCode($code)
    {
        return static::where('code', strtoupper($code))->first();
    }
}
