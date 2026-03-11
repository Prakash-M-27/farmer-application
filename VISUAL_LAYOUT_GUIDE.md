# 🎨 Visual Layout Guide

## Page Structure Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    BACKGROUND CAROUSEL                       │
│              (Full-screen, auto-rotating)                    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │                    HEADER                           │    │
│  │  [Logo] Tamil Voice Assistant    [EN/தமிழ்] [🎤]   │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌──────────────────────────────────────────────────┐      │
│  │  WELCOME SECTION (backdrop blur + white bg)      │      │
│  │  வணக்கம், விவசாயி!                              │      │
│  │  Choose a module to get started...               │      │
│  └──────────────────────────────────────────────────┘      │
│                                                              │
│  ┌──────────────────────────────────────────────────┐      │
│  │  VOICE MESSAGE (if active)                       │      │
│  │  You said: "..."                                 │      │
│  └──────────────────────────────────────────────────┘      │
│                                                              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │   MODULE    │ │   MODULE    │ │   MODULE    │          │
│  │    CARD     │ │    CARD     │ │    CARD     │          │
│  │  [Icon]     │ │  [Icon]     │ │  [Icon]     │          │
│  │  Voice      │ │  Climate    │ │  Market     │          │
│  │  Assistant  │ │  Engine     │ │  Intel      │          │
│  │  [Open →]   │ │  [Open →]   │ │  [Open →]   │          │
│  └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │   MODULE    │ │   MODULE    │ │   MODULE    │          │
│  │    CARD     │ │    CARD     │ │    CARD     │          │
│  │  [Icon]     │ │  [Icon]     │ │  [Icon]     │          │
│  │  Break-Even │ │  Financial  │ │  Farm       │          │
│  │  Calculator │ │  Risk       │ │  Memory     │          │
│  │  [Open →]   │ │  [Open →]   │ │  [Open →]   │          │
│  └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                              │
│  ┌──────────────────────────────────────────────────┐      │
│  │  FEATURE CAROUSEL SECTION                        │      │
│  │  சிறப்பு விவசாய தீர்வுகள்                       │      │
│  │                                                   │      │
│  │  ┌────────────────────────────────────────┐     │      │
│  │  │  [←]    FEATURE IMAGE    [→]           │     │      │
│  │  │                                         │     │      │
│  │  │     (Horizontal sliding carousel)       │     │      │
│  │  │                                         │     │      │
│  │  │           ● ○ ○  (indicators)          │     │      │
│  │  └────────────────────────────────────────┘     │      │
│  └──────────────────────────────────────────────────┘      │
│                                                              │
│  ┌──────────────────────────────────────────────────┐      │
│  │  TODAY'S TIP                                     │      │
│  │  [☁️] Good day to plant crops...                │      │
│  └──────────────────────────────────────────────────┘      │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              BOTTOM NAVIGATION (Mobile)            │    │
│  │    [🏠]  [💬]  [☁️]  [📈]  [👤]                   │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. Background Carousel Layer
```
┌─────────────────────────────────────┐
│  Image 1 (opacity: 100%)            │  ← Currently visible
│  Image 2 (opacity: 0%)              │  ← Hidden
│  Image 3 (opacity: 0%)              │  ← Hidden
│  Image 4 (opacity: 0%)              │  ← Hidden
│  ─────────────────────────────────  │
│  Dark Overlay (50% black)           │  ← For text readability
└─────────────────────────────────────┘
     ↓ After 4.5 seconds
┌─────────────────────────────────────┐
│  Image 1 (opacity: 0%)              │  ← Fading out
│  Image 2 (opacity: 100%)            │  ← Fading in
│  Image 3 (opacity: 0%)              │  ← Hidden
│  Image 4 (opacity: 0%)              │  ← Hidden
└─────────────────────────────────────┘
```

### 2. Feature Carousel Component
```
┌─────────────────────────────────────────────────┐
│  [←]                                       [→]  │ ← Arrows (hover)
│                                                  │
│  ┌──────────┐┌──────────┐┌──────────┐         │
│  │ Image 1  ││ Image 2  ││ Image 3  │         │
│  │ (visible)││ (hidden) ││ (hidden) │         │
│  └──────────┘└──────────┘└──────────┘         │
│                                                  │
│              ● ○ ○                              │ ← Indicators
└─────────────────────────────────────────────────┘
     ↓ Click right arrow
┌─────────────────────────────────────────────────┐
│  [←]                                       [→]  │
│                                                  │
│  ┌──────────┐┌──────────┐┌──────────┐         │
│  │ Image 1  ││ Image 2  ││ Image 3  │         │
│  │ (hidden) ││ (visible)││ (hidden) │         │
│  └──────────┘└──────────┘└──────────┘         │
│                                                  │
│              ○ ● ○                              │
└─────────────────────────────────────────────────┘
```

### 3. Module Card with Backdrop Blur
```
┌─────────────────────────────────┐
│  ╔═══════════════════════════╗  │ ← White 95% opacity
│  ║  ┌─────┐                  ║  │ ← Backdrop blur effect
│  ║  │ 💬  │                  ║  │
│  ║  └─────┘                  ║  │
│  ║                           ║  │
│  ║  Voice Assistant          ║  │
│  ║  Get farming advice...    ║  │
│  ║                           ║  │
│  ║  [Open →]                 ║  │
│  ╚═══════════════════════════╝  │
└─────────────────────────────────┘
     Background image visible through blur
```

## Responsive Behavior

### Desktop (≥768px)
```
┌────────────────────────────────────────────────────┐
│  SIDEBAR  │  HEADER                                │
│           │────────────────────────────────────────│
│  [Home]   │  Welcome Section                       │
│  [Voice]  │                                        │
│  [Weather]│  [Card] [Card] [Card]                  │
│  [Market] │  [Card] [Card] [Card]                  │
│  [Memory] │                                        │
│  [Profile]│  Feature Carousel                      │
│           │                                        │
│  Settings │  Today's Tip                           │
│  [Logout] │                                        │
└────────────────────────────────────────────────────┘
```

### Mobile (<768px)
```
┌──────────────────────────┐
│  HEADER                  │
│  [Logo] [EN/தமிழ்] [🎤]  │
├──────────────────────────┤
│  Welcome Section         │
│                          │
│  [Card]                  │
│  [Card]                  │
│  [Card]                  │
│  [Card]                  │
│  [Card]                  │
│  [Card]                  │
│                          │
│  Feature Carousel        │
│  (Touch swipe enabled)   │
│                          │
│  Today's Tip             │
├──────────────────────────┤
│  BOTTOM NAV              │
│  [🏠] [💬] [☁️] [📈] [👤] │
└──────────────────────────┘
```

## Color & Styling Guide

### Background Carousel
- **Position:** Fixed, full-screen
- **Z-index:** -10 (behind everything)
- **Overlay:** Black 50% opacity
- **Transition:** Fade, 1 second

### Feature Carousel
- **Height:** 256px (mobile), 320px (desktop)
- **Background:** Gray-100
- **Border Radius:** 8px
- **Transition:** Slide, 500ms

### Cards & Sections
- **Background:** White 95% opacity
- **Backdrop Blur:** Small (4px)
- **Border Radius:** 12px
- **Shadow:** Large

### Header & Sidebar
- **Background:** White 95% opacity
- **Backdrop Blur:** Small (4px)
- **Position:** Sticky (header), Fixed (sidebar)

## Animation Timeline

### Background Carousel
```
0s ────────────────────────────────────────────────────
   Image 1: Visible (opacity: 100%)
   
4.5s ──────────────────────────────────────────────────
   Image 1: Fading out (opacity: 100% → 0%)
   Image 2: Fading in (opacity: 0% → 100%)
   Duration: 1 second
   
5.5s ──────────────────────────────────────────────────
   Image 2: Visible (opacity: 100%)
   
10s ───────────────────────────────────────────────────
   Image 2: Fading out
   Image 3: Fading in
   Duration: 1 second
```

### Feature Carousel (Manual)
```
User clicks right arrow:
   
0ms ───────────────────────────────────────────────────
   Container: translateX(0%)
   
500ms ─────────────────────────────────────────────────
   Container: translateX(-100%)
   Transition: ease-out
```

## Interaction States

### Feature Carousel Arrows
- **Default:** Opacity 0% (hidden)
- **Hover on carousel:** Opacity 100% (visible)
- **Hover on arrow:** Background white 100%
- **Click:** Slide to next/previous

### Feature Carousel Dots
- **Inactive:** White 60%, width 8px
- **Active:** White 100%, width 24px
- **Click:** Jump to specific slide

### Module Cards
- **Default:** Shadow medium
- **Hover:** Shadow large, translate up 4px
- **Transition:** All properties, 200ms

## Z-Index Hierarchy
```
100: Modals/Dialogs
 50: Header (sticky)
 40: Sidebar
 30: Bottom Nav
 20: Cards & Content
 10: Overlays
  0: Base content
-10: Background Carousel ← Behind everything
```

## Accessibility Features

✅ **Keyboard Navigation**
- Tab through carousel controls
- Enter/Space to activate buttons

✅ **Screen Readers**
- ARIA labels on all buttons
- Alt text on all images
- Semantic HTML structure

✅ **Visual Indicators**
- Clear focus states
- High contrast text
- Large touch targets (44x44px minimum)

✅ **Motion**
- Smooth transitions
- No jarring movements
- Respects prefers-reduced-motion (can be added)

## Performance Optimization

✅ **Images**
- Next.js Image component
- Lazy loading
- Responsive sizes
- WebP format support

✅ **Animations**
- CSS transforms (GPU accelerated)
- Will-change hints
- Debounced interactions

✅ **Code**
- Component-based architecture
- Minimal re-renders
- Efficient state management

---

This visual guide shows exactly how the carousels are structured and integrated into your Tamil Voice Farming Assistant app!
