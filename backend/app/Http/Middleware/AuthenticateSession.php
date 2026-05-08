<?php

namespace App\Http\Middleware;

use Illuminate\Session\Middleware\AuthenticateSession as Middleware;

class AuthenticateSession extends Middleware
{
    protected function store($request)
    {
        return $request->session();
    }
}
