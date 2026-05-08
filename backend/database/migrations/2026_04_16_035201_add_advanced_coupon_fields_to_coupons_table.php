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
        Schema::table('coupons', function (Blueprint $table) {
            $table->boolean('free_shipping')->default(false);
            $table->json('category_ids')->nullable();
            $table->json('product_ids')->nullable();
            $table->json('exclude_category_ids')->nullable();
            $table->json('exclude_product_ids')->nullable();
            $table->boolean('first_order_only')->default(false);
            $table->integer('minimum_quantity')->default(1);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('coupons', function (Blueprint $table) {
            $table->dropColumn([
                'free_shipping',
                'category_ids',
                'product_ids',
                'exclude_category_ids',
                'exclude_product_ids',
                'first_order_only',
                'minimum_quantity',
            ]);
        });
    }
};
