<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Support\Str;

class ReferralController extends Controller
{
    public function generateReferralCode(Request $request)
    {
        $user = auth()->user();
        $referralCode = strtoupper(substr(md5($user->id . time()), 0, 8));

        return response()->json([
            'success' => true,
            'data' => [
                'referral_code' => $referral_code,
                'referral_link' => url('/register?ref=' . $referral_code),
            ]
        ]);
    }

    public function validateReferralCode(Request $request)
    {
        $request->validate([
            'referral_code' => 'required|string',
        ]);

        $referral = Referral::where('referral_code', strtoupper($request->referral_code))
            ->where('is_completed', false)
            ->first();

        if (!$referral) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid referral code'
            ], 400);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'referrer' => $referral->referrer->name,
                'referral_code' => $referral->referral_code,
            ]
        ]);
    }

    public function applyReferral(Request $request)
    {
        $request->validate([
            'referral_code' => 'required|string',
        ]);

        $user = auth()->user();
        $referral = Referral::where('referral_code', strtoupper($request->referral_code))
            ->where('is_completed', false)
            ->first();

        if (!$referral) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid referral code'
            ], 400);
        }

        if ($referral->referred_id === $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot use your own referral code'
            ], 400);
        }

        // Update referral with referred user
        $referral->update([
            'referred_id' => $user->id,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'referral' => $referral,
                'message' => 'Referral code applied successfully',
            ]
        ]);
    }

    public function myReferrals(Request $request)
    {
        $user = auth()->user();
        $referrals = $user->referralsAsReferrer()->with('referred')->paginate(20);

        return response()->json([
            'success' => true,
            'data' => [
                'referrals' => $referrals,
                'total_completed' => $user->referralsAsReferrer()->where('is_completed', true)->count(),
                'total_pending' => $user->referralsAsReferrer()->where('is_completed', false)->count(),
                'total_rewards' => $user->referralsAsReferrer()->where('is_completed', true)->sum('referrer_reward'),
            ]
        ]);
    }

    public function completeReferral(Request $request)
    {
        $request->validate([
            'referral_id' => 'required|integer',
            'order_id' => 'required|integer',
        ]);

        $referral = Referral::findOrFail($request->referral_id);

        if ($referral->is_completed) {
            return response()->json([
                'success' => false,
                'message' => 'Referral already completed'
            ], 400);
        }

        // Define reward amounts
        $referrerReward = 10.00; // $10 for referrer
        $referredReward = 5.00;   // $5 for referred user

        // Complete the referral
        $referral->complete($request->order_id, $referrerReward, $referredReward);

        // Add loyalty points to referrer
        if ($referral->referrer->loyaltyPoints) {
            $referral->referrer->loyaltyPoints->addPoints(
                100, // 100 loyalty points
                'Referral reward',
                $request->order_id
            );
        }

        // Add loyalty points to referred user
        if ($referral->referred->loyaltyPoints) {
            $referral->referred->loyaltyPoints->addPoints(
                50, // 50 loyalty points
                'Referral signup bonus',
                $request->order_id
            );
        }

        return response()->json([
            'success' => true,
            'data' => [
                'referral' => $referral,
                'referrer_reward' => $referrerReward,
                'referred_reward' => $referredReward,
            ]
        ]);
    }
}
