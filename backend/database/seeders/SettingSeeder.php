<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            [
                'key' => 'site_name',
                'value' => 'E-Commerce Store',
                'type' => 'text',
                'group' => 'general',
            ],
            [
                'key' => 'site_description',
                'value' => 'Your one-stop shop for all your needs',
                'type' => 'text',
                'group' => 'general',
            ],
            [
                'key' => 'site_logo',
                'value' => null,
                'type' => 'image',
                'group' => 'general',
            ],
            [
                'key' => 'contact_email',
                'value' => 'info@ecommerce.com',
                'type' => 'text',
                'group' => 'contact',
            ],
            [
                'key' => 'contact_phone',
                'value' => '+966500000000',
                'type' => 'text',
                'group' => 'contact',
            ],
            [
                'key' => 'contact_address',
                'value' => 'Riyadh, Saudi Arabia',
                'type' => 'text',
                'group' => 'contact',
            ],
            [
                'key' => 'currency',
                'value' => 'USD',
                'type' => 'text',
                'group' => 'general',
            ],
            [
                'key' => 'tax_rate',
                'value' => '15',
                'type' => 'number',
                'group' => 'general',
            ],
            [
                'key' => 'shipping_cost',
                'value' => '20',
                'type' => 'number',
                'group' => 'shipping',
            ],
            [
                'key' => 'free_shipping_threshold',
                'value' => '200',
                'type' => 'number',
                'group' => 'shipping',
            ],
            [
                'key' => 'facebook_url',
                'value' => 'https://facebook.com/ecommerce',
                'type' => 'text',
                'group' => 'social',
            ],
            [
                'key' => 'twitter_url',
                'value' => 'https://twitter.com/ecommerce',
                'type' => 'text',
                'group' => 'social',
            ],
            [
                'key' => 'instagram_url',
                'value' => 'https://instagram.com/ecommerce',
                'type' => 'text',
                'group' => 'social',
            ],
        ];

        foreach ($settings as $setting) {
            Setting::create($setting);
        }
    }
}
