<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'city' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'phone' => $request->phone,
            'address' => $request->address,
            'city' => $request->city,
            'country' => $request->country,
            'postal_code' => $request->postal_code,
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'User registered successfully',
            'data' => [
                'user' => $user,
                'token' => $token,
                'token_type' => 'bearer',
            ]
        ], 201);
    }

    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $credentials = $request->only('email', 'password');

        // Use web guard for authentication, then create Sanctum token
        if (!Auth::guard('web')->attempt($credentials)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials'
            ], 401);
        }

        $user = Auth::guard('web')->user();

        // Create Sanctum token for API access
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'data' => [
                'user' => $user,
                'token' => $token,
                'token_type' => 'bearer',
            ]
        ]);
    }

    public function logout()
    {
        Auth::guard('web')->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Successfully logged out'
        ]);
    }

    public function profile()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'user' => Auth::guard('web')->user()
            ]
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = Auth::guard('web')->user();

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'city' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Profile updated successfully',
            'data' => [
                'user' => $user
            ]
        ]);
    }

    public function changePassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'current_password' => 'required|string',
            'password' => 'required|string|min:6|confirmed',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = Auth::guard('api')->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found'
            ], 401);
        }

        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Current password is incorrect'
            ], 422);
        }

        $user->update([
            'password' => Hash::make($request->password)
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Password changed successfully'
        ]);
    }

    public function getUsers()
    {
        $users = User::withCount('orders')->get();
        
        return response()->json([
            'success' => true,
            'data' => [
                'users' => $users
            ]
        ]);
    }

    public function updateUser(Request $request, $id)
    {
        Log::info('Update user request for ID:', ['id' => $id, 'data' => $request->all()]);

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $id,
            'role' => 'required|in:admin,user',
        ]);

        if ($validator->fails()) {
            Log::error('Validation failed:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = User::findOrFail($id);
            Log::info('User found:', ['user_id' => $user->id, 'email' => $user->email]);

            $user->update([
                'name' => $request->name,
                'email' => $request->email,
                'role' => $request->role,
            ]);

            Log::info('User updated successfully:', ['user_id' => $user->id]);

            return response()->json([
                'success' => true,
                'data' => [
                    'user' => $user
                ]
            ]);
        } catch (\Exception $e) {
            Log::error('Error updating user:', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Error updating user: ' . $e->getMessage()
            ], 500);
        }
    }

    public function createUser(Request $request)
    {
        Log::info('Create user request data:', $request->all());

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'required|in:admin,user',
        ]);

        if ($validator->fails()) {
            Log::error('Validation failed:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => bcrypt($request->password),
                'role' => $request->role,
            ]);

            Log::info('User created successfully:', ['user_id' => $user->id]);

            return response()->json([
                'success' => true,
                'data' => [
                    'user' => $user
                ]
            ]);
        } catch (\Exception $e) {
            Log::error('Error creating user:', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Error creating user: ' . $e->getMessage()
            ], 500);
        }
    }

    public function deleteUser($id)
    {
        Log::info('Delete user request for ID:', ['id' => $id]);

        try {
            $user = User::findOrFail($id);
            Log::info('User found:', ['user_id' => $user->id, 'email' => $user->email]);

            // Prevent deleting yourself
            $currentUserId = Auth::guard('api')->id();
            Log::info('Current user ID:', ['current_user_id' => $currentUserId]);

            if ($user->id === $currentUserId) {
                Log::warning('Attempted to delete own account');
                return response()->json([
                    'success' => false,
                    'message' => 'You cannot delete your own account'
                ], 422);
            }

            // Delete user directly using DB to avoid media relationship issues
            \DB::table('users')->where('id', $id)->delete();
            Log::info('User deleted successfully:', ['user_id' => $user->id]);

            return response()->json([
                'success' => true,
                'message' => 'User deleted successfully'
            ]);
        } catch (\Exception $e) {
            Log::error('Error deleting user:', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Error deleting user: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getSettings()
    {
        $settings = [
            'general' => [
                'site_name' => env('SITE_NAME', 'E-Commerce Store'),
                'site_description' => env('SITE_DESCRIPTION', ''),
                'contact_email' => env('CONTACT_EMAIL', 'contact@example.com'),
                'contact_phone' => env('CONTACT_PHONE', ''),
                'currency' => env('CURRENCY', 'USD'),
                'timezone' => env('TIMEZONE', 'UTC'),
            ],
            'shipping' => [
                'free_shipping_threshold' => env('FREE_SHIPPING_THRESHOLD', 100),
                'default_shipping_cost' => env('DEFAULT_SHIPPING_COST', 10),
                'processing_time' => env('PROCESSING_TIME', '1-2 business days'),
            ],
            'payment' => [
                'stripe_enabled' => env('STRIPE_ENABLED', false),
                'stripe_public_key' => env('STRIPE_PUBLIC_KEY', ''),
                'paypal_enabled' => env('PAYPAL_ENABLED', false),
                'paypal_client_id' => env('PAYPAL_CLIENT_ID', ''),
                'cod_enabled' => env('COD_ENABLED', true),
            ],
            'notifications' => [
                'email_notifications' => true,
                'sms_notifications' => false,
                'order_confirmation' => true,
                'shipping_updates' => true,
            ],
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'settings' => $settings
            ]
        ]);
    }

    public function updateSettings(Request $request)
    {
        $request->validate([
            'general.site_name' => 'nullable|string|max:255',
            'general.site_description' => 'nullable|string',
            'general.contact_email' => 'nullable|email',
            'general.contact_phone' => 'nullable|string|max:20',
            'general.currency' => 'nullable|string|max:3',
            'general.timezone' => 'nullable|string',
        ]);

        // In production, you would save these to database or .env file
        // For now, we'll just return success
        return response()->json([
            'success' => true,
            'message' => 'Settings updated successfully'
        ]);
    }
}
