<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\LoyaltyPoint;
use App\Models\LoyaltyTransaction;
use App\Models\User;

class LoyaltyPointsController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $loyaltyPoints = $user->loyaltyPoints ?? LoyaltyPoint::create([
            'user_id' => $user->id,
            'points' => 0,
            'points_earned' => 0,
            'points_redeemed' => 0,
            'points_value' => 0.01,
            'tier' => 1,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'loyalty_points' => $loyaltyPoints,
                'balance' => $loyaltyPoints->balance,
                'points_value' => $loyaltyPoints->points_value,
                'tier' => $loyaltyPoints->tier,
            ]
        ]);
    }

    public function transactions(Request $request)
    {
        $user = auth()->user();
        $transactions = $user->loyaltyTransactions()->orderBy('created_at', 'desc')->paginate(20);

        return response()->json([
            'success' => true,
            'data' => [
                'transactions' => $transactions,
            ]
        ]);
    }

    public function redeem(Request $request)
    {
        $request->validate([
            'points' => 'required|integer|min:1',
        ]);

        $user = auth()->user();
        $loyaltyPoints = $user->loyaltyPoints;

        if (!$loyaltyPoints || $loyaltyPoints->points < $request->points) {
            return response()->json([
                'success' => false,
                'message' => 'Insufficient points'
            ], 400);
        }

        try {
            $transaction = $loyaltyPoints->redeemPoints(
                $request->points,
                'Points redeemed by user',
                $request->order_id
            );

            return response()->json([
                'success' => true,
                'data' => [
                    'transaction' => $transaction,
                    'new_balance' => $loyaltyPoints->balance,
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 400);
        }
    }

    public function calculatePoints(Request $request)
    {
        $request->validate([
            'amount' => 'required|numeric|min:0',
        ]);

        // 1 point for every $1 spent
        $points = floor($request->amount);

        return response()->json([
            'success' => true,
            'data' => [
                'points' => $points,
                'amount' => $request->amount,
            ]
        ]);
    }
}
