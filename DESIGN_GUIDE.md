# CalPac Design Guide

## Overview
CalPac is inspired by Cal AI - Food Calorie Tracker and features a modern, clean design with an intuitive user interface.

## Color Palette

### Primary Colors
- **Teal (#4ECDC4)**: Primary accent color used for buttons, progress bars, and highlights
- **Light Teal (#95E1D3)**: Secondary accent for meal type badges
- **Coral (#FF6B6B)**: Used for consumed calories and important statistics
- **Gold (#FFD700)**: Used for breakfast icons and weekly average
- **Salmon (#FFE5B4)**: Light background for icons

### Neutral Colors
- **Dark Gray (#1D1D1F)**: Primary text color
- **Medium Gray (#8E8E93)**: Secondary text and labels
- **Light Gray (#C7C7CC)**: Placeholder text
- **Background Gray (#F8F9FA)**: Main background
- **Card White (#FFFFFF)**: Card backgrounds

### Status Colors
- **Success Green (#34C759)**: Success states and checkmarks
- **Warning Coral (#FF6B6B)**: Warnings and consumed calories

## Typography

### Font Sizes
- **H1**: 28px - Screen titles
- **H2**: 20-24px - Section titles
- **H3**: 18px - Card titles
- **Body**: 16px - Regular text
- **Small**: 14px - Labels and secondary text
- **Tiny**: 12px - Helper text

### Font Weights
- **Bold (700)**: Headlines and important values
- **Semi-bold (600)**: Section titles and labels
- **Regular (400)**: Body text

## Component Styles

### Cards
- **Border Radius**: 16-24px (rounded corners)
- **Shadow**: Subtle shadows for depth
- **Padding**: 16-24px internal spacing
- **Background**: White (#FFFFFF)

### Buttons
- **Height**: 52-56px
- **Border Radius**: 12-14px
- **Active Color**: Teal (#4ECDC4)
- **Disabled**: Gray (#C7C7CC)
- **Shadow**: Elevated appearance

### Progress Bars
- **Height**: 12-16px
- **Border Radius**: 8px
- **Fill Color**: Teal (#4ECDC4)
- **Background**: Light gray (#E5E5EA)

### Input Fields
- **Height**: 50-56px
- **Border**: 2px solid (#E5E5EA)
- **Border Radius**: 12-14px
- **Background**: Light gray (#F9F9F9)
- **Focus**: Teal border

### Tab Bar
- **Height**: 80px
- **Background**: White
- **Shadow**: Elevated with shadow
- **Active Color**: Teal (#4ECDC4)
- **Inactive Color**: Gray (#8E8E93)

## Icons & Emojis

### Meal Type Icons
- **Breakfast**: 🌅 (Sunrise)
- **Lunch**: 🌞 (Sun)
- **Dinner**: 🌙 (Moon)
- **Snack**: 🍿 (Popcorn)

### Feature Icons
- **Home**: 🏠
- **Add**: ➕
- **Profile**: 👤
- **Consumed**: 🔥
- **Goal**: 🎯
- **Chart**: 📊
- **Calendar**: 📅

## Spacing

### Standard Spacing Scale
- **XS**: 4px
- **SM**: 8px
- **MD**: 12px
- **LG**: 16px
- **XL**: 20px
- **XXL**: 24px

### Section Spacing
- **Screen Padding**: 20px
- **Section Gap**: 24px
- **Card Gap**: 12px
- **Content Padding**: 16-24px

## Animations & Interactions

### Gestures
- **Long Press**: Delete meal items
- **Tap**: Navigate, select, and confirm actions
- **Swipe**: Future gesture support

### Transitions
- **Modal**: Slide up animation
- **Navigation**: Fade transition
- **Feedback**: Immediate visual response

## Layout Patterns

### Screen Structure
1. **Header**: Title and greeting
2. **Main Content**: Cards and data
3. **Actions**: Buttons and controls
4. **Footer**: Additional info or actions

### Card Hierarchy
1. **Primary Card**: Main information (calories, progress)
2. **Secondary Cards**: Supporting information
3. **Tertiary Cards**: Quick actions or minor data

### Grid Layout
- **2 columns**: Stats and quick add items
- **4 columns**: Meal type selection
- **Full width**: Main content and forms

## User Experience Principles

1. **Clarity**: Clear visual hierarchy and readable text
2. **Feedback**: Immediate visual response to actions
3. **Consistency**: Uniform design patterns throughout
4. **Accessibility**: High contrast and readable sizes
5. **Delight**: Pleasant animations and friendly copy

## Responsive Design

### Breakpoints
- **Small**: < 360px (adjust padding)
- **Medium**: 360-414px (standard)
- **Large**: > 414px (more padding)

### Adaptations
- Font sizes scale slightly
- Card widths adjust
- Spacing scales proportionally

## Implementation Notes

### Shadows
```javascript
shadowColor: '#000',
shadowOffset: {width: 0, height: 4},
shadowOpacity: 0.1,
shadowRadius: 12,
elevation: 5,
```

### Border Radius
- **Small**: 8px
- **Medium**: 12-14px
- **Large**: 16-24px
- **Circular**: 50%

### Colors in Code
Always use hex codes for consistency:
- Teal: `#4ECDC4`
- White: `#FFFFFF`
- Dark text: `#1D1D1F`

## Accessibility

### Contrast Ratios
- Normal text: Minimum 4.5:1
- Large text: Minimum 3:1
- Interactive elements: High contrast

### Touch Targets
- Minimum 44x44px for all interactive elements
- Adequate spacing between elements

## Future Enhancements

### Dark Mode
- Dark background: `#1D1D1F`
- Light text: `#FFFFFF`
- Accent colors remain teal

### Animations
- Smooth transitions
- Loading states
- Success animations

---

*This design guide ensures consistency across all screens and components in CalPac.*
