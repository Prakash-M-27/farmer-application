@echo off
echo Downloading farming images for carousel...
echo.

cd /d "%~dp0"

echo Creating images directory...
if not exist "public\images" mkdir "public\images"

echo.
echo Downloading background images...
curl -L "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&h=1080&fit=crop" -o "public\images\bg-farm-1.jpg"
echo [1/7] Rice paddy field downloaded

curl -L "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&h=1080&fit=crop" -o "public\images\bg-farm-2.jpg"
echo [2/7] Farmer working downloaded

curl -L "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1920&h=1080&fit=crop" -o "public\images\bg-farm-3.jpg"
echo [3/7] Tractor farming downloaded

curl -L "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1920&h=1080&fit=crop" -o "public\images\bg-farm-4.jpg"
echo [4/7] Wheat field downloaded

echo.
echo Downloading feature images...
curl -L "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop" -o "public\images\feature-1.jpg"
echo [5/7] Smart irrigation downloaded

curl -L "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop" -o "public\images\feature-2.jpg"
echo [6/7] Crop monitoring downloaded

curl -L "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop" -o "public\images\feature-3.jpg"
echo [7/7] Fresh produce downloaded

echo.
echo ========================================
echo All images downloaded successfully!
echo ========================================
echo.
echo Images saved to: public\images\
echo.
echo Next: Run "npm run dev" to see the carousels with real images!
echo.
pause
