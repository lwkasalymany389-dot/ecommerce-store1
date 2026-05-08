<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name_en',
        'name_ar',
        'description_en',
        'description_ar',
        'short_description_en',
        'short_description_ar',
        'slug',
        'sku',
        'price',
        'compare_price',
        'cost_price',
        'track_quantity',
        'quantity',
        'weight',
        'dimensions',
        'category_id',
        'brand',
        'status',
        'featured',
        'has_variants',
        'rating',
        'reviews_count',
        'meta_title',
        'meta_description',
        'low_stock_threshold',
    ];

    protected $appends = [
        'name',
        'description',
        'stock',
        'image',
        'primary_image_url',
        'display_price',
        'has_discount',
        'discount_percentage',
        'is_in_stock',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'compare_price' => 'decimal:2',
        'cost_price' => 'decimal:2',
        'track_quantity' => 'boolean',
        'quantity' => 'integer',
        'weight' => 'decimal:2',
        'featured' => 'boolean',
        'has_variants' => 'boolean',
        'rating' => 'decimal:2',
        'reviews_count' => 'integer',
    ];

    // Relationships
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function images()
    {
        return $this->hasMany(ProductImage::class)->orderBy('sort_order');
    }

    public function primaryImage()
    {
        return $this->hasOne(ProductImage::class)->where('is_primary', true);
    }

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function cartItems()
    {
        return $this->hasMany(Cart::class);
    }

    public function wishlistItems()
    {
        return $this->hasMany(Wishlist::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function approvedReviews()
    {
        return $this->hasMany(Review::class)->where('is_approved', true);
    }

    public function inventoryMovements()
    {
        return $this->hasMany(InventoryMovement::class);
    }

    public function analytics()
    {
        return $this->hasMany(ProductAnalytics::class);
    }

    public function comparisons()
    {
        return $this->hasMany(ProductComparison::class);
    }

    // Media Library
    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('product_images')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);
    }

    public function registerMediaConversions(Media $media = null): void
    {
        $this->addMediaConversion('thumbnail')
            ->width(200)
            ->height(200)
            ->sharpen(10);

        $this->addMediaConversion('medium')
            ->width(500)
            ->height(500);

        $this->addMediaConversion('large')
            ->width(1200)
            ->height(1200);
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeFeatured($query)
    {
        return $query->where('featured', true);
    }

    public function scopeInStock($query)
    {
        return $query->where(function ($q) {
            $q->where('track_quantity', false)
              ->orWhere('quantity', '>', 0);
        });
    }

    public function scopeByCategory($query, $categoryId)
    {
        return $query->where('category_id', $categoryId);
    }

    public function scopeByBrand($query, $brand)
    {
        return $query->where('brand', $brand);
    }

    public function scopeSearch($query, $term)
    {
        return $query->where(function ($q) use ($term) {
            $q->where('name_en', 'like', "%{$term}%")
              ->orWhere('name_ar', 'like', "%{$term}%")
              ->orWhere('description_en', 'like', "%{$term}%")
              ->orWhere('description_ar', 'like', "%{$term}%")
              ->orWhere('sku', 'like', "%{$term}%")
              ->orWhere('brand', 'like', "%{$term}%");
        });
    }

    public function scopeLowStock($query)
    {
        return $query->where('track_quantity', true)
                     ->whereColumn('quantity', '<=', 'low_stock_threshold');
    }

    public function scopeOutOfStock($query)
    {
        return $query->where('track_quantity', true)
                     ->where('quantity', '<=', 0);
    }

    // Attributes
    public function getNameAttribute()
    {
        return app()->getLocale() === 'ar' ? $this->name_ar : $this->name_en;
    }

    public function getDescriptionAttribute()
    {
        return app()->getLocale() === 'ar' ? $this->description_ar : $this->description_en;
    }

    public function getShortDescriptionAttribute()
    {
        return app()->getLocale() === 'ar' ? $this->short_description_ar : $this->short_description_en;
    }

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
        return !$this->track_quantity || $this->quantity > 0;
    }

    public function getStockAttribute()
    {
        return $this->quantity;
    }

    public function getImageAttribute()
    {
        // Check if image field exists in products table
        if (isset($this->attributes['image']) && $this->attributes['image']) {
            return $this->attributes['image'];
        }
        return $this->primary_image_url;
    }

    public function getPrimaryImageUrlAttribute()
    {
        if ($this->primaryImage) {
            // If it's an external URL, return it directly
            if (str_starts_with($this->primaryImage->image, 'http')) {
                return $this->primaryImage->image;
            }
            // If it's already a full path (images/products/), use asset directly
            if (str_starts_with($this->primaryImage->image, 'images/')) {
                return asset($this->primaryImage->image);
            }
            // Otherwise, assume it's a storage path
            return asset('storage/' . $this->primaryImage->image);
        }

        $firstImage = $this->images->first();
        if ($firstImage) {
            // If it's an external URL, return it directly
            if (str_starts_with($firstImage->image, 'http')) {
                return $firstImage->image;
            }
            // If it's already a full path (images/products/), use asset directly
            if (str_starts_with($firstImage->image, 'images/')) {
                return asset($firstImage->image);
            }
            // Otherwise, assume it's a storage path
            return asset('storage/' . $firstImage->image);
        }

        return asset('images/default-product.png');
    }

    public function getUrlAttribute()
    {
        return route('products.show', $this->slug);
    }

    // Methods
    public function updateRating()
    {
        $this->rating = $this->approvedReviews()->avg('rating') ?? 0;
        $this->reviews_count = $this->approvedReviews()->count();
        $this->save();
    }

    public function decreaseStock($quantity)
    {
        if ($this->track_quantity) {
            $this->quantity -= $quantity;
            $this->save();
        }
    }

    public function increaseStock($quantity)
    {
        if ($this->track_quantity) {
            $this->quantity += $quantity;
            $this->save();
        }
    }

    public function isInWishlist($userId = null)
    {
        $userId = $userId ?? auth()->id();
        return $this->wishlistItems()->where('user_id', $userId)->exists();
    }

    public function getAverageRating()
    {
        return $this->approvedReviews()->avg('rating') ?? 0;
    }

    public function getTotalReviews()
    {
        return $this->approvedReviews()->count();
    }
}
