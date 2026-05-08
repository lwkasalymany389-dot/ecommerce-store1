<?php

namespace App\Http\Middleware;

use Illuminate\Cache\RateLimiter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter as RateLimiterFacade;

class ThrottleRequests extends \Illuminate\Routing\Middleware\ThrottleRequests
{
    protected function resolveRequestSignature(Request $request)
    {
        return sha1(
            $request->method() .
            '|' . $request->server('SERVER_NAME') .
            '|' . $request->ip() .
            '|' . $request->route()->getDomain() .
            '|' . $request->url() .
            '|' . $request->fingerprint()
        );
    }

    protected function resolveRateLimiter($name, Request $request)
    {
        return RateLimiter::resolve($name, function ($limit) use ($request) {
            return $limit->by($request->ip()?->user()?->id ?: $request->ip());
        });
    }
}
