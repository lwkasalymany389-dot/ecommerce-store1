<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('coupons', function (Blueprint $table) {
            // Add Arabic and English fields
            $table->string('name_ar')->nullable()->after('code');
            $table->string('name_en')->nullable()->after('name_ar');
            $table->text('description_ar')->nullable()->after('description');
            $table->text('description_en')->nullable()->after('description_ar');
            
            // Add missing fields
            $table->string('name')->nullable()->after('name_en');
            $table->decimal('minimum_amount', 10, 2)->default(0)->after('value');
            $table->integer('user_usage_limit')->nullable()->after('usage_limit');
            $table->boolean('free_shipping')->default(false)->after('is_active');
            $table->json('category_ids')->nullable()->after('free_shipping');
            $table->json('product_ids')->nullable()->after('category_ids');
            $table->json('exclude_category_ids')->nullable()->after('product_ids');
            $table->json('exclude_product_ids')->nullable()->after('exclude_category_ids');
            $table->boolean('first_order_only')->default(false)->after('exclude_product_ids');
            $table->integer('minimum_quantity')->default(1)->after('first_order_only');
            
            // Rename and add date fields
            $table->renameColumn('start_date', 'starts_at');
            $table->renameColumn('end_date', 'expires_at');
            $table->dateTime('starts_at')->nullable()->change();
            $table->dateTime('expires_at')->nullable()->change();
            
            // Rename amount fields to match model
            $table->renameColumn('min_order_amount', 'minimum_amount');
            $table->renameColumn('max_discount_amount', 'maximum_discount');
        });
    }

    public function down(): void
    {
        Schema::table('coupons', function (Blueprint $table) {
            // Drop added fields
            $table->dropColumn([
                'name_ar',
                'name_en',
                'description_ar',
                'description_en',
                'name',
                'user_usage_limit',
                'free_shipping',
                'category_ids',
                'product_ids',
                'exclude_category_ids',
                'exclude_product_ids',
                'first_order_only',
                'minimum_quantity'
            ]);
            
            // Revert renames
            $table->renameColumn('starts_at', 'start_date');
            $table->renameColumn('expires_at', 'end_date');
            $table->date('start_date')->nullable()->change();
            $table->date('end_date')->nullable()->change();
            
            // Revert amount field renames
            $table->renameColumn('minimum_amount', 'min_order_amount');
            $table->renameColumn('maximum_discount', 'max_discount_amount');
        });
    }
};
