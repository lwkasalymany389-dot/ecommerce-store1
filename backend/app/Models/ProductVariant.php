<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'sku',
        'name',
        'price',
        'compare_price',
        'cost_price',
        'quantity',
        'weight',
        'image',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'compare_price' => 'decimal:2',
        'cost_price' => 'decimal:2',
        'quantity' => 'integer',
        'weight' => 'decimal:2',
    ];

    // Relationships
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function attributes()
    {
        return $this->hasMany(VariantAttribute::class);
    }

    public function cartItems()
    {
        return $this->hasMany(Cart::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    // Scopes
    public function scopeInStock($query)
    {
        return $query->where('quantity', '>', 0);
    }

    // Attributes
    public function getDisplayPriceAttribute()
    {
        return number_format($this->price, 2);
    }

    public function getFormattedComparePriceAttribute()
    {
        return $this->compare_price ? number_format($this->compare_price, 2) : null;
    }

    public function getHasDiscountAttribute()
    {
        return $this->compare_price && $this->compare_price > $this->price;
    }

    public function getDiscountPercentageAttribute()
    {
        if (!$this->has_discount) {
            return 0;
        }

        return round((($this->compare_price - $this->price) / $this->compare_price) * 100);
    }

    public function getIsInStockAttribute()
    {
        return $this->quantity > 0;
    }

    public function getAttributesStringAttribute()
    {
        $attributes = $this->attributes()->pluck('attribute_value')->toArray();
        return implode(', ', $attributes);
    }

    // Methods
    public function decreaseStock($quantity)
    {
        $this->quantity -= $quantity;
        $this->save();
    }

    public function increaseStock($quantity)
    {
        $this->quantity += $quantity;
        $this->save();
    }

    public function getAttributeValue($attributeName)
    {
        $attribute = $this->attributes()->where('attribute_name', $attributeName)->first();
        return $attribute ? $attribute->attribute_value : null;
    }

    public function setAttributeValue($attributeName, $attributeValue)
    {
        $this->attributes()->updateOrCreate(
            ['attribute_name' => $attributeName],
            ['attribute_value' => $attributeValue]
        );
    }
}
