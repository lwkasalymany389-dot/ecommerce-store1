<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\ValidatePostSize as Middleware;

class ValidatePostSize extends Middleware
{
    protected function getMaxPostSize()
    {
        return $this->getPostMaxSize();
    }
}
