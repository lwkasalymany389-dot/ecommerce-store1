<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\PaymentGateway;

class PaymentGatewayController extends Controller
{
    public function index(Request $request)
    {
        $query = PaymentGateway::orderBy('created_at', 'desc');

        // Filter by active status
        if ($request->has('is_active')) {
            $query->where('is_active', $request->is_active);
        }

        // Filter by sandbox mode
        if ($request->has('is_sandbox')) {
            $query->where('is_sandbox', $request->is_sandbox);
        }

        $gateways = $query->get();

        return response()->json([
            'success' => true,
            'data' => [
                'gateways' => $gateways,
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        $gateway = PaymentGateway::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => [
                'gateway' => $gateway,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:payment_gateways,code',
            'provider' => 'required|string',
            'config' => 'nullable|array',
            'processing_fee' => 'nullable|numeric',
            'currency' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        $gateway = PaymentGateway::create([
            'name' => $request->name,
            'code' => $request->code,
            'provider' => $request->provider,
            'config' => $request->config,
            'processing_fee' => $request->processing_fee ?? 0,
            'currency' => $request->currency ?? 'USD',
            'description' => $request->description,
            'is_active' => true,
            'is_sandbox' => true,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'gateway' => $gateway,
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'sometimes|string',
            'code' => 'sometimes|string|unique:payment_gateways,code,' . $id,
            'provider' => 'sometimes|string',
            'is_active' => 'sometimes|boolean',
            'is_sandbox' => 'sometimes|boolean',
            'config' => 'sometimes|array',
            'processing_fee' => 'sometimes|numeric',
            'currency' => 'sometimes|string',
            'description' => 'sometimes|string',
        ]);

        $gateway = PaymentGateway::findOrFail($id);
        $gateway->update($request->all());

        return response()->json([
            'success' => true,
            'data' => [
                'gateway' => $gateway,
            ]
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $gateway = PaymentGateway::findOrFail($id);
        $gateway->delete();

        return response()->json([
            'success' => true,
            'data' => [
                'message' => 'Payment gateway deleted successfully',
            ]
        ]);
    }

    public function toggleActive(Request $request, $id)
    {
        $gateway = PaymentGateway::findOrFail($id);
        $gateway->update([
            'is_active' => !$gateway->is_active,
        ]);

        return response()->json([
            'success' => true,
            'data' => [
                'gateway' => $gateway,
            ]
        ]);
    }

    public function getActiveGateways(Request $request)
    {
        $gateways = PaymentGateway::active()->get();

        return response()->json([
            'success' => true,
            'data' => [
                'gateways' => $gateways,
            ]
        ]);
    }
}
