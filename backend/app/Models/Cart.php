<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'session_id',
        'product_id',
        'variant_id',
        'quantity',
        'price',
    ];

    protected $casts = [
        'quantity' => 'integer',
        'price' => 'decimal:2',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
    }

    // Scopes
    public function scopeForUser($query, $userId = null)
    {
        $userId = $userId ?? auth()->id();
        return $query->where('user_id', $userId);
    }

    public function scopeForSession($query, $sessionId)
    {
        return $query->where('session_id', $sessionId);
    }

    // Attributes
    public function getSubtotalAttribute()
    {
        return $this->quantity * $this->price;
    }

    public function getFormattedSubtotalAttribute()
    {
        return number_format($this->subtotal, 2);
    }

    public function getProductNameAttribute()
    {
        return $this->product ? $this->product->name : 'Product not found';
    }

    public function getProductImageAttribute()
    {
        return $this->product ? $this->product->primary_image_url : asset('images/default-product.png');
    }

    // Methods
    public function increaseQuantity($amount = 1)
    {
        $this->increment('quantity', $amount);
    }

    public function decreaseQuantity($amount = 1)
    {
        if ($this->quantity > $amount) {
            $this->decrement('quantity', $amount);
        } else {
            $this->delete();
        }
    }

    public function updateQuantity($quantity)
    {
        if ($quantity > 0) {
            $this->update(['quantity' => $quantity]);
        } else {
            $this->delete();
        }
    }

    public function isAvailable()
    {
        if (!$this->product) {
            return false;
        }

        if ($this->variant) {
            return $this->variant->quantity >= $this->quantity;
        }

        return $this->product->is_in_stock;
    }

    public static function getCartTotal($userId = null, $sessionId = null)
    {
        $query = static::query();

        if ($userId) {
            $query->forUser($userId);
        } elseif ($sessionId) {
            $query->forSession($sessionId);
        }

        return $query->with(['product', 'variant'])
            ->get()
            ->sum(function ($item) {
                return $item->quantity * $item->price;
            });
    }

    public static function getCartItemsCount($userId = null, $sessionId = null)
    {
        $query = static::query();

        if ($userId) {
            $query->forUser($userId);
        } elseif ($sessionId) {
            $query->forSession($sessionId);
        }

        return $query->sum('quantity');
    }
}
