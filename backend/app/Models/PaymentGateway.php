<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PaymentGateway extends Model
{
    protected $fillable = [
        'name',
        'code',
        'provider',
        'is_active',
        'is_sandbox',
        'config',
        'processing_fee',
        'currency',
        'description',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'is_sandbox' => 'boolean',
        'config' => 'array',
        'processing_fee' => 'decimal:2',
    ];

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeSandbox($query)
    {
        return $query->where('is_sandbox', true);
    }

    public function scopeProduction($query)
    {
        return $query->where('is_sandbox', false);
    }

    public function getConfig($key, $default = null)
    {
        return data_get($this->config, $key, $default);
    }

    public function setConfig($key, $value)
    {
        $config = $this->config ?? [];
        data_set($config, $key, $value);
        $this->config = $config;
        $this->save();
    }
}
