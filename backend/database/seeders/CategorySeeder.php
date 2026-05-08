<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name_en' => 'Electronics',
                'name_ar' => 'الإلكترونيات',
                'description_en' => 'Electronic devices and accessories',
                'description_ar' => 'الأجهزة الإلكترونية والإكسسوارات',
                'slug' => 'electronics',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name_en' => 'Clothing',
                'name_ar' => 'الملابس',
                'description_en' => 'Fashion and clothing items',
                'description_ar' => 'الأزياء والملابس',
                'slug' => 'clothing',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name_en' => 'Home & Garden',
                'name_ar' => 'المنزل والحديقة',
                'description_en' => 'Home and garden products',
                'description_ar' => 'منتجات المنزل والحديقة',
                'slug' => 'home-garden',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'name_en' => 'Sports',
                'name_ar' => 'الرياضة',
                'description_en' => 'Sports and fitness equipment',
                'description_ar' => 'معدات الرياضة واللياقة',
                'slug' => 'sports',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'name_en' => 'Books',
                'name_ar' => 'الكتب',
                'description_en' => 'Books and educational materials',
                'description_ar' => 'الكتب والمواد التعليمية',
                'slug' => 'books',
                'sort_order' => 5,
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
