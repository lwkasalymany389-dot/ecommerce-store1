@echo off
cd /d C:\wamp64\www\ecommerce-store1\backend
C:\wamp64\bin\php\php8.3.28\php.exe artisan serve --host=0.0.0.0 --port=8000
pause
