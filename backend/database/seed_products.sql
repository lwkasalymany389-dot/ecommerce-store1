USE ecommerce_store;

-- Insert sample products
INSERT INTO products (name_en, name_ar, description_en, description_ar, slug, sku, price, compare_price, quantity, category_id, brand, status, featured, rating, reviews_count, created_at, updated_at) VALUES
('Wireless Bluetooth Headphones', 'سماعات بلوتوث لاسلكية', 'High-quality wireless headphones with noise cancellation and long battery life.', 'سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء وعمر بطارية طويل.', 'wireless-bluetooth-headphones', 'WBH-001', 149.99, 199.99, 50, 1, 'TechSound', 'active', true, 4.5, 120, NOW(), NOW()),
('Smart Watch Pro', 'ساعة ذكية احترافية', 'Advanced smartwatch with health monitoring, GPS, and 7-day battery life.', 'ساعة ذكية متطورة مع مراقبة الصحة ونظام تحديد المواقع وعمر بطارية 7 أيام.', 'smart-watch-pro', 'SWP-002', 299.99, NULL, 30, 1, 'TechFit', 'active', true, 4.8, 85, NOW(), NOW()),
('Premium Cotton T-Shirt', 'تيشيرت قطني ممتاز', 'Comfortable 100% cotton t-shirt available in multiple colors.', 'تيشيرت قطني مريح بنسبة 100% متوفر بألوان متعددة.', 'premium-cotton-tshirt', 'PCT-003', 29.99, NULL, 100, 2, 'ComfortWear', 'active', false, 4.2, 200, NOW(), NOW()),
('Modern Desk Lamp', 'مصباح مكتب حديث', 'LED desk lamp with adjustable brightness and USB charging port.', 'مصباح مكتب LED مع سطوع قابل للتعديل ومنفذ شحن USB.', 'modern-desk-lamp', 'MDL-004', 49.99, 69.99, 75, 3, 'HomeGlow', 'active', true, 4.6, 45, NOW(), NOW()),
('Running Shoes', 'حذاء رياضي للجري', 'Lightweight running shoes with cushioned sole for maximum comfort.', 'حذاء رياضي خفيف الوزن بنعل مبطن لراحة قصوى.', 'running-shoes', 'RS-005', 89.99, NULL, 60, 2, 'SpeedRun', 'active', true, 4.7, 150, NOW(), NOW()),
('Laptop Stand', 'حامل لابتوب', 'Ergonomic laptop stand for better posture and cooling.', 'حامل لابتوب مريح لتحسين الوضعية وتبريد اللابتوب.', 'laptop-stand', 'LS-006', 39.99, NULL, 80, 1, 'DeskPro', 'active', false, 4.3, 60, NOW(), NOW()),
('Wireless Mouse', 'ماوس لاسلكي', 'Precision wireless mouse with ergonomic design.', 'ماوس لاسلكي بدقة عالية وتصميم مريح.', 'wireless-mouse', 'WM-007', 24.99, NULL, 120, 1, 'TechSound', 'active', false, 4.1, 90, NOW(), NOW()),
('Gaming Keyboard', 'لوحة مفاتيح للألعاب', 'Mechanical gaming keyboard with RGB lighting.', 'لوحة مفاتيح ميكانيكية للألعاب مع إضاءة RGB.', 'gaming-keyboard', 'GK-008', 79.99, 99.99, 40, 1, 'GameGear', 'active', true, 4.7, 110, NOW(), NOW()),
('Yoga Mat', 'حصيرة يوغا', 'Non-slip yoga mat with cushioned surface.', 'حصيرة يوغا مانعة للانزلاق بسطح مبطن.', 'yoga-mat', 'YM-009', 34.99, NULL, 90, 4, 'FitLife', 'active', false, 4.4, 70, NOW(), NOW()),
('Novel Book', 'رواية', 'Best-selling novel with captivating story.', 'رواية مبيعات متصدرة بقصة آسرة.', 'novel-book', 'NB-010', 19.99, NULL, 150, 5, 'ReadMore', 'active', false, 4.5, 180, NOW(), NOW());
