<?php

namespace App\Http\Middleware;

use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Closure;
use Illuminate\Http\Request;

class RequirePassword
{
    public function handle(Request $request, Closure $next, string $guard = null)
    {
        $user = Auth::guard($guard)->user();

        if ($user && ! Hash::check($request->input('password'), $user->password)) {
            return back()->withErrors([
                'password' => __('auth.password_mismatch'),
            ]);
        }

        return $next($request);
    }
}
