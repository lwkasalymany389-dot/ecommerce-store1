<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\HandlePrecognitiveRequests as Middleware;

class HandlePrecognitiveRequests extends Middleware
{
    protected function isPrecognitiveRequest($request)
    {
        return $request->isPrecognitive();
    }
}
