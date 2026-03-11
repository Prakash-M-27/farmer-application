# Image Carousel Setup Guide

## ✅ What's Been Integrated

### 1. Background Carousel
- Full-screen background carousel with fade transitions
- Auto-rotates every 4.5 seconds
- Dark overlay (50% opacity) for text readability
- Positioned behind all content (z-index: -10)
- Currently using placeholder images

### 2. Feature Carousel
- Card-based carousel with horizontal slide transitions
- Navigation arrows (visible on hover)
- Indicator dots for slide position
- Integrated into the main page below module cards
- Currently using placeholder images

### 3. UI Enhancements
- All cards, header, and sidebar now have backdrop blur effect
- Semi-transparent white backgrounds (95% opacity)
- Better visibility over the background carousel
- Maintains modern, clean design

## 🖼️ Adding Your Images

### Step 1: Prepare Your Images

**Background Images (4 images recommended):**
- Size: 1920x1080px (Full HD)
- Format: JPG or WebP
- Theme: Tamil Nadu farming scenes
- Examples:
  - Rice paddy fields
  - Farmers working
  - Tractors/equipment
  - Crop close-ups

**Feature Images (3 images recommended):**
- Size: 800x600px
- Format: JPG or WebP
- Theme: Farming technology/solutions
- Examples:
  - Modern irrigation
  - Crop monitoring
  - Market scenes

### Step 2: Add Images to Project

1. Place images in `/public/images/` folder:
   ```
   /public/images/
   ├── bg-farm-1.jpg
   ├── bg-farm-2.jpg
   ├── bg-farm-3.jpg
   ├── bg-farm-4.jpg
   ├── feature-1.jpg
   ├── feature-2.jpg
   └── feature-3.jpg
   ```

### Step 3: Update Image Paths

Open `app/page.tsx` and update the image arrays:

```typescript
const backgroundImages = [
  "/images/bg-farm-1.jpg",
  "/images/bg-farm-2.jpg",
  "/images/bg-farm-3.jpg",
  "/images/bg-farm-4.jpg",
]

const featureImages = [
  "/images/feature-1.jpg",
  "/images/feature-2.jpg",
  "/images/feature-3.jpg",
]
```

## 🎨 Customization Options

### Change Background Carousel Speed

In `app/page.tsx`, modify the interval prop:

```typescript
<BackgroundCarousel images={backgroundImages} interval={5000} />
// interval is in milliseconds (5000 = 5 seconds)
```

### Adjust Overlay Darkness

In `components/BackgroundCarousel.jsx`, change the overlay opacity:

```jsx
<div className="absolute inset-0 bg-black/50" />
// Change /50 to /30 (lighter) or /70 (darker)
```

### Change Feature Carousel Height

In `components/FeatureCarousel.jsx`, modify the height classes:

```jsx
<div className="relative w-full h-64 md:h-80 ...">
// h-64 = mobile height, md:h-80 = desktop height
```

### Adjust Card Transparency

In any component, modify the backdrop blur:

```jsx
className="bg-white/95 backdrop-blur-sm"
// Change /95 to /90 (more transparent) or /100 (solid)
```

## 🌐 Free Image Resources

### Recommended Sites:
1. **Unsplash** - https://unsplash.com/s/photos/indian-farming
2. **Pexels** - https://www.pexels.com/search/tamil-nadu-agriculture/
3. **Pixabay** - https://pixabay.com/images/search/indian-farm/

### Search Keywords:
- "Tamil Nadu farming"
- "Indian agriculture"
- "rice paddy field India"
- "Indian farmer"
- "sugarcane field"
- "tractor farming India"
- "agricultural technology"

## 🚀 Testing

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:3000

3. Check:
   - Background carousel auto-rotates
   - Feature carousel arrows work
   - Indicator dots are clickable
   - All content is readable
   - Responsive on mobile

## 📱 Mobile Optimization

Both carousels are fully responsive:
- Background carousel scales to screen size
- Feature carousel adjusts height on mobile
- Navigation arrows remain accessible
- Touch swipe works on mobile devices

## 🔧 Troubleshooting

**Images not showing?**
- Check file paths are correct
- Ensure images are in `/public/images/` folder
- Verify image file extensions match

**Carousel not rotating?**
- Check browser console for errors
- Ensure interval prop is set correctly

**Content not visible?**
- Increase backdrop blur opacity
- Adjust overlay darkness
- Check z-index values

## 📝 Component Files

- `components/BackgroundCarousel.jsx` - Full-screen background
- `components/FeatureCarousel.jsx` - Feature card carousel
- `app/page.tsx` - Main page integration
- `components/module-card.tsx` - Updated with backdrop blur
- `components/header.tsx` - Updated with backdrop blur
- `components/sidebar.tsx` - Updated with backdrop blur

## ✨ Features

✅ Auto-rotating background carousel
✅ Manual navigation feature carousel
✅ Smooth transitions
✅ Responsive design
✅ Accessibility compliant
✅ Performance optimized
✅ No breaking changes to existing code
