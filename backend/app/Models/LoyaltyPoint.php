<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LoyaltyPoint extends Model
{
    protected $fillable = [
        'user_id',
        'points',
        'points_earned',
        'points_redeemed',
        'points_value',
        'tier',
    ];

    protected $casts = [
        'points' => 'integer',
        'points_earned' => 'integer',
        'points_redeemed' => 'integer',
        'points_value' => 'decimal:2',
        'tier' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function transactions()
    {
        return $this->hasMany(LoyaltyTransaction::class);
    }

    public function getBalanceAttribute()
    {
        return $this->points;
    }

    public function getPointsValueAttribute()
    {
        return $this->points * $this->points_value;
    }

    public function addPoints($points, $description = null, $orderId = null)
    {
        $this->points += $points;
        $this->points_earned += $points;
        $this->save();

        $transaction = LoyaltyTransaction::create([
            'user_id' => $this->user_id,
            'order_id' => $orderId,
            'type' => 'earn',
            'points' => $points,
            'balance_before' => $this->points - $points,
            'balance_after' => $this->points,
            'description' => $description,
        ]);

        return $transaction;
    }

    public function redeemPoints($points, $description = null, $orderId = null)
    {
        if ($this->points < $points) {
            throw new \Exception('Insufficient points');
        }

        $this->points -= $points;
        $this->points_redeemed += $points;
        $this->save();

        $transaction = LoyaltyTransaction::create([
            'user_id' => $this->user_id,
            'order_id' => $orderId,
            'type' => 'redeem',
            'points' => -$points,
            'balance_before' => $this->points + $points,
            'balance_after' => $this->points,
            'description' => $description,
        ]);

        return $transaction;
    }
}
