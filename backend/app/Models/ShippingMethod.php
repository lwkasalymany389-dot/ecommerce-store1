<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ShippingMethod extends Model
{
    protected $fillable = [
        'name',
        'code',
        'provider',
        'is_active',
        'base_price',
        'price_per_kg',
        'estimated_days',
        'config',
        'description',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'base_price' => 'decimal:2',
        'price_per_kg' => 'decimal:2',
        'estimated_days' => 'decimal:2',
        'config' => 'array',
    ];

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeByProvider($query, $provider)
    {
        return $query->where('provider', $provider);
    }

    public function calculatePrice($weight)
    {
        return $this->base_price + ($this->price_per_kg * $weight);
    }
}
