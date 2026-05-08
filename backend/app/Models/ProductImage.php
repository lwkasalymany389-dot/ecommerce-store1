<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class ProductImage extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'image',
        'alt_text_en',
        'alt_text_ar',
        'sort_order',
        'is_primary',
    ];

    protected $appends = [
        'image_url',
    ];

    protected $casts = [
        'is_primary' => 'boolean',
        'sort_order' => 'integer',
    ];

    // Relationships
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    // Scopes
    public function scopePrimary($query)
    {
        return $query->where('is_primary', true);
    }

    public function scopeOrdered($query)
    {
        return $query->orderBy('sort_order');
    }

    // Attributes
    public function getAltTextAttribute()
    {
        return app()->getLocale() === 'ar' ? $this->alt_text_ar : $this->alt_text_en;
    }

    public function getImageUrlAttribute()
    {
        // If it's an external URL, return it directly
        if (str_starts_with($this->image, 'http')) {
            return $this->image;
        }
        // If it's already a full path (images/products/), use asset directly
        if (str_starts_with($this->image, 'images/')) {
            return asset($this->image);
        }
        // Otherwise, assume it's a storage path
        return asset('storage/' . $this->image);
    }

    // Methods
    public function makePrimary()
    {
        // Remove primary status from all other images of this product
        static::where('product_id', $this->product_id)
            ->where('id', '!=', $this->id)
            ->update(['is_primary' => false]);

        // Set this image as primary
        $this->update(['is_primary' => true]);
    }
}
