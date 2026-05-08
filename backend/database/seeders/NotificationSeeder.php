<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Notification;
use App\Models\User;

class NotificationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all users
        $users = User::all();

        foreach ($users as $user) {
            // Create sample notifications for each user
            Notification::create([
                'user_id' => $user->id,
                'title' => 'طلب جديد',
                'message' => 'تم استلام طلبك بنجاح. رقم الطلب: #12345',
                'type' => 'success',
                'is_read' => false,
                'data' => json_encode(['order_number' => '12345']),
            ]);

            Notification::create([
                'user_id' => $user->id,
                'title' => 'تم الشحن',
                'message' => 'طلبك #12345 تم شحنه وسيصلك قريباً',
                'type' => 'info',
                'is_read' => false,
                'data' => json_encode(['order_number' => '12345', 'status' => 'shipped']),
            ]);

            Notification::create([
                'user_id' => $user->id,
                'title' => 'منتج جديد',
                'message' => 'تم إضافة منتج جديد قد يعجبك',
                'type' => 'info',
                'is_read' => true,
                'data' => json_encode(['product_id' => '1']),
            ]);

            Notification::create([
                'user_id' => $user->id,
                'title' => 'عرض خاص',
                'message' => 'خصم 20% على جميع المنتجات لفترة محدودة',
                'type' => 'warning',
                'is_read' => true,
                'data' => json_encode(['discount' => '20%']),
            ]);
        }
    }
}
