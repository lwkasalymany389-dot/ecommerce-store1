<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Previous gaming keyboard image
$oldKeyboardImage = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400';

$currentImg = DB::table('product_images')->where('product_id', 8)->value('image');

echo "Current image: {$currentImg}\n";
echo "Reverting to: {$oldKeyboardImage}\n\n";

DB::table('product_images')->where('product_id', 8)->update(['image' => $oldKeyboardImage]);

$updatedImg = DB::table('product_images')->where('product_id', 8)->value('image');
echo "Reverted image: {$updatedImg}\n";
echo "Done!\n";
