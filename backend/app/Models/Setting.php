<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
        'type',
        'description',
    ];

    protected $casts = [
        'value' => 'array',
    ];

    // Scopes
    public function scopeByKey($query, $key)
    {
        return $query->where('key', $key);
    }

    // Methods
    public static function get($key, $default = null)
    {
        $setting = static::byKey($key)->first();
        
        if (!$setting) {
            return $default;
        }

        if ($setting->type === 'boolean') {
            return (bool) $setting->value;
        }

        if ($setting->type === 'number') {
            return (float) $setting->value;
        }

        if ($setting->type === 'json') {
            return is_array($setting->value) ? $setting->value : json_decode($setting->value, true);
        }

        return $setting->value;
    }

    public static function set($key, $value, $type = 'string', $description = null)
    {
        return static::updateOrCreate(
            ['key' => $key],
            [
                'value' => $value,
                'type' => $type,
                'description' => $description,
            ]
        );
    }

    public static function getAll()
    {
        $settings = static::all();
        $result = [];

        foreach ($settings as $setting) {
            $result[$setting->key] = $setting->value;
        }

        return $result;
    }
}
