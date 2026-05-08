<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Referral extends Model
{
    protected $fillable = [
        'referrer_id',
        'referred_id',
        'referral_code',
        'is_completed',
        'completed_at',
        'referrer_reward',
        'referred_reward',
        'order_id',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'referrer_reward' => 'decimal:2',
        'referred_reward' => 'decimal:2',
        'completed_at' => 'datetime',
    ];

    public function referrer()
    {
        return $this->belongsTo(User::class, 'referrer_id');
    }

    public function referred()
    {
        return $this->belongsTo(User::class, 'referred_id');
    }

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function complete($orderId, $referrerReward, $referredReward)
    {
        $this->update([
            'is_completed' => true,
            'completed_at' => now(),
            'order_id' => $orderId,
            'referrer_reward' => $referrerReward,
            'referred_reward' => $referredReward,
        ]);

        return $this;
    }
}
