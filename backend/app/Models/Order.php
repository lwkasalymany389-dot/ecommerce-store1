<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'order_number',
        'status',
        'payment_status',
        'payment_method',
        'subtotal',
        'tax',
        'shipping',
        'discount',
        'total',
        'shipping_address',
        'city',
        'country',
        'phone',
        'postal_code',
        'notes',
        'shipped_at',
        'delivered_at',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'shipping' => 'decimal:2',
        'total' => 'decimal:2',
        'shipped_at' => 'datetime',
        'delivered_at' => 'datetime',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function couponUsage()
    {
        return $this->hasMany(CouponUsage::class);
    }

    // Scopes
    public function scopeForUser($query, $userId = null)
    {
        $userId = $userId ?? auth()->id();
        return $query->where('user_id', $userId);
    }

    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    public function scopeByPaymentStatus($query, $paymentStatus)
    {
        return $query->where('payment_status', $paymentStatus);
    }

    // Attributes
    public function getFormattedSubtotalAttribute()
    {
        return number_format($this->subtotal, 2);
    }

    public function getFormattedTaxAmountAttribute()
    {
        return number_format($this->tax_amount, 2);
    }

    public function getFormattedShippingAmountAttribute()
    {
        return number_format($this->shipping_amount, 2);
    }

    public function getFormattedDiscountAmountAttribute()
    {
        return number_format($this->discount_amount, 2);
    }

    public function getFormattedTotalAmountAttribute()
    {
        return number_format($this->total_amount, 2);
    }

    public function getStatusLabelAttribute()
    {
        return ucfirst($this->status);
    }

    public function getPaymentStatusLabelAttribute()
    {
        return ucfirst($this->payment_status);
    }

    public function getCanCancelAttribute()
    {
        return in_array($this->status, ['pending', 'processing']);
    }

    public function getCanTrackAttribute()
    {
        return in_array($this->status, ['processing', 'shipped', 'delivered']);
    }

    // Methods
    public function generateOrderNumber()
    {
        do {
            $orderNumber = 'ORD-' . strtoupper(uniqid());
        } while (static::where('order_number', $orderNumber)->exists());

        $this->order_number = $orderNumber;
        $this->save();
    }

    public function updateStatus($status)
    {
        $this->status = $status;

        if ($status === 'shipped') {
            $this->shipped_at = now();
        } elseif ($status === 'delivered') {
            $this->delivered_at = now();
        }

        $this->save();
    }

    public function updatePaymentStatus($paymentStatus)
    {
        $this->payment_status = $paymentStatus;
        $this->save();
    }

    public function getTotalItemsCount()
    {
        return $this->items()->sum('quantity');
    }

    public function getItemsSummary()
    {
        $items = $this->items()->with('product')->get();
        $summary = [];

        foreach ($items as $item) {
            if ($item->product) {
                $summary[] = $item->quantity . 'x ' . $item->product->name;
            }
        }

        return implode(', ', $summary);
    }

    public function restoreStock()
    {
        foreach ($this->items as $item) {
            if ($item->product) {
                $item->product->increaseStock($item->quantity);
            }
        }
    }

    public function deductStock()
    {
        foreach ($this->items as $item) {
            if ($item->product) {
                $item->product->decreaseStock($item->quantity);
            }
        }
    }
}
