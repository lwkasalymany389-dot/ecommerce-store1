<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@ecommerce.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
            'phone' => '+966500000000',
            'address' => 'Riyadh, Saudi Arabia',
            'city' => 'Riyadh',
            'country' => 'Saudi Arabia',
            'postal_code' => '12345',
        ]);

        // Create regular user
        User::create([
            'name' => 'Test User',
            'email' => 'user@ecommerce.com',
            'password' => Hash::make('user123'),
            'role' => 'user',
            'phone' => '+966500000001',
            'address' => 'Jeddah, Saudi Arabia',
            'city' => 'Jeddah',
            'country' => 'Saudi Arabia',
            'postal_code' => '23456',
        ]);
    }
}
