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
        Schema::create('customer_analytics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->date('date')->unique();
            $table->integer('page_views')->default(0);
            $table->integer('products_viewed')->default(0);
            $table->integer('add_to_cart')->default(0);
            $table->integer('add_to_wishlist')->default(0);
            $table->integer('orders_placed')->default(0);
            $table->decimal('total_spent', 15, 2)->default(0);
            $table->integer('products_purchased')->default(0);
            $table->string('favorite_category')->nullable();
            $table->decimal('average_order_value', 15, 2)->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customer_analytics');
    }
};
