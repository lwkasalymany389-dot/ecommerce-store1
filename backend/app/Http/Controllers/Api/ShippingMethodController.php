<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ShippingMethod;

class ShippingMethodController extends Controller
{
    public function index(Request $request)
    {
        $query = ShippingMethod::orderBy('created_at', 'desc');

        // Filter by active status
        if ($request->has('is_active')) {
            $query->where('is_active', $request->is_active);
        }

        // Filter by provider
        if ($request->has('provider')) {
            $query->byProvider($request->provider);
        }

        $methods = $query->get();

        return response()->json([
            'success' => true,
            'data' => [
                'methods' => $methods,
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $method = ShippingMethod::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'method' => $method,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:shipping_methods,code',
            'provider' => 'required|string',
            'base_price' => 'required|numeric',
            'price_per_kg' => 'required|numeric',
            'estimated_days' => 'nullable|numeric',
            'config' => 'nullable|array',
            'description' => 'nullable|string',
        ]);

        $method = ShippingMethod::create([
            'name' => $request->name,
            'code' => $request->code,
            'provider' => $request->provider,
            'base_price' => $request->base_price,
            'price_per_kg' => $request->price_per_kg,
            'estimated_days' => $request->estimated_days,
            'config' => $request->config,
            'description' => $request->description,
            'is_active' => true,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'method' => $method,
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'sometimes|string',
            'code' => 'sometimes|string|unique:shipping_methods,code,' . $id,
            'provider' => 'sometimes|string',
            'is_active' => 'sometimes|boolean',
            'base_price' => 'sometimes|numeric',
            'price_per_kg' => 'sometimes|numeric',
            'estimated_days' => 'sometimes|numeric',
            'config' => 'sometimes|array',
            'description' => 'sometimes|string',
        ]);

        $method = ShippingMethod::findOrFail($id);
        $method->update($request->all());

        return response()->json([
            'success' => true,
            'data' => [
                'method' => $method,
            ]
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $method = ShippingMethod::findOrFail($id);
        $method->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Shipping method deleted successfully',
            ]
        ]);
    }

    public function toggleActive(Request $request, $id)
    {
        $method = ShippingMethod::findOrFail($id);
        $method->update([
            'is_active' => !$method->is_active,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'method' => $method,
            ]
        ]);
    }

    public function calculatePrice(Request $request, $id)
    {
        $request->validate([
            'weight' => 'required|numeric',
        ]);

        $method = ShippingMethod::findOrFail($id);
        $price = $method->calculatePrice($request->weight);

        return response()->json([
            'success' => true,
            'data' => [
                'price' => $price,
                'method' => $method,
            ]
        ]);
    }

    public function getActiveMethods(Request $request)
    {
        $methods = ShippingMethod::active()->get();

        return response()->json([
            'success' => true,
            'data' => [
                'methods' => $methods,
            ]
        ]);
    }
}
