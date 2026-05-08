<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('payment_gateways', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Stripe, PayPal, etc.
            $table->string('code')->unique(); // stripe, paypal, etc.
            $table->string('provider'); // stripe, paypal, etc.
            $table->boolean('is_active')->default(true);
            $table->boolean('is_sandbox')->default(true);
            $table->json('config')->nullable(); // API keys, secrets, etc.
            $table->decimal('processing_fee', 5, 2)->default(0);
            $table->string('currency')->default('USD');
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payment_gateways');
    }
};
