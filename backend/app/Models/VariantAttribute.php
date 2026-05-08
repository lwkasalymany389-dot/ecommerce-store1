<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VariantAttribute extends Model
{
    use HasFactory;

    protected $fillable = [
        'variant_id',
        'attribute_name',
        'attribute_value',
    ];

    // Relationships
    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
    }

    // Scopes
    public function scopeByName($query, $attributeName)
    {
        return $query->where('attribute_name', $attributeName);
    }

    public function scopeByValue($query, $attributeValue)
    {
        return $query->where('attribute_value', $attributeValue);
    }
}
