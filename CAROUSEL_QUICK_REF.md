# Quick Carousel Customization Reference

## 🖼️ Update Images (app/page.tsx)

```typescript
// Line 62-73
const backgroundImages = [
  "/images/bg-farm-1.jpg",  // Replace with your image paths
  "/images/bg-farm-2.jpg",
  "/images/bg-farm-3.jpg",
  "/images/bg-farm-4.jpg",
]

const featureImages = [
  "/images/feature-1.jpg",  // Replace with your image paths
  "/images/feature-2.jpg",
  "/images/feature-3.jpg",
]
```

## ⏱️ Change Rotation Speed (app/page.tsx)

```typescript
// Line 101
<BackgroundCarousel images={backgroundImages} interval={4500} />
// Change 4500 to desired milliseconds (e.g., 5000 = 5 seconds)
```

## 🌑 Adjust Overlay Darkness (components/BackgroundCarousel.jsx)

```jsx
// Line 28
<div className="absolute inset-0 bg-black/50" />
// Options: /30 (light), /40, /50 (default), /60, /70 (dark)
```

## 📏 Change Feature Carousel Height (components/FeatureCarousel.jsx)

```jsx
// Line 12
<div className="relative w-full h-64 md:h-80 ...">
// Mobile: h-48, h-56, h-64 (default), h-72
// Desktop: md:h-64, md:h-72, md:h-80 (default), md:h-96
```

## 💫 Adjust Transparency (any component)

```jsx
// Cards, Header, Sidebar
className="bg-white/95 backdrop-blur-sm"
// Options: /80, /85, /90, /95 (default), /100 (solid)
```

## 🎨 Change Transition Speed

### Background Carousel (components/BackgroundCarousel.jsx)
```jsx
// Line 16
className="... transition-opacity duration-1000 ..."
// Options: duration-500, duration-700, duration-1000 (default), duration-1500
```

### Feature Carousel (components/FeatureCarousel.jsx)
```jsx
// Line 14
className="flex transition-transform duration-500 ..."
// Options: duration-300, duration-500 (default), duration-700
```

## 🔢 Add/Remove Images

Simply add or remove paths from the arrays:

```typescript
const backgroundImages = [
  "/images/bg-1.jpg",
  "/images/bg-2.jpg",
  "/images/bg-3.jpg",
  "/images/bg-4.jpg",
  "/images/bg-5.jpg",  // Add more
  "/images/bg-6.jpg",  // Add more
]
```

## 🎯 Common Combinations

### Slower, Darker Background
```typescript
// app/page.tsx
<BackgroundCarousel images={backgroundImages} interval={6000} />

// components/BackgroundCarousel.jsx
<div className="absolute inset-0 bg-black/70" />
```

### Faster, Lighter Background
```typescript
// app/page.tsx
<BackgroundCarousel images={backgroundImages} interval={3000} />

// components/BackgroundCarousel.jsx
<div className="absolute inset-0 bg-black/30" />
```

### Taller Feature Carousel
```jsx
// components/FeatureCarousel.jsx
<div className="relative w-full h-80 md:h-96 ...">
```

### More Transparent Cards
```jsx
// components/module-card.tsx
className="... bg-white/85 backdrop-blur-md ..."
```

## 📱 Image Optimization Tips

1. **Compress images** before adding (use TinyPNG or similar)
2. **Use WebP format** for better performance
3. **Recommended sizes:**
   - Background: 1920x1080px (max 500KB)
   - Feature: 800x600px (max 200KB)
4. **Name files clearly:** bg-rice-field.jpg, feature-irrigation.jpg

## 🚀 Quick Test Checklist

- [ ] Images load correctly
- [ ] Background rotates automatically
- [ ] Feature carousel arrows work
- [ ] Indicator dots are clickable
- [ ] Text is readable over background
- [ ] Responsive on mobile
- [ ] No console errors
