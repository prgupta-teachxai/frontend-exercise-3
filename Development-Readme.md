# Figma-Inspired Pricing Page - Next.js Project

A modern, responsive pricing and landing page built with Next.js 13+ and Material-UI (MUI), inspired by Figma's official pricing page design.

## 🚀 Tech Stack

- **Framework**: Next.js 13+ (App Router)
- **UI Library**: Material-UI (MUI) v5
- **Language**: TypeScript
- **Styling**: MUI's `sx` prop & styled-components
- **Icons**: @mui/icons-material
- **Package Manager**: npm/yarn

## 📦 Installation

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Step 1: Install Dependencies

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

Or with yarn:

```bash
yarn add @mui/material @emotion/react @emotion/styled @mui/icons-material
```

### Step 2: Project Structure

```
project-root/
├── app/
│   ├── components/
│   │   ├── AppAppBar.tsx          # Navigation bar with dropdowns
│   │   ├── Hero.tsx               # Hero section
│   │   ├── LogoCollection.tsx     # Animated logo carousel
│   │   ├── Features.tsx           # Seat comparison features
│   │   ├── Pricing.tsx            # Pricing cards with toggles
│   │   ├── FAQ.tsx                # Feature comparison table
│   │   ├── PricingFAQ.tsx         # Sticky sidebar FAQ
│   │   └── Footer.tsx             # Footer with links
│   ├── page.tsx                   # Main page component
│   └── layout.tsx                 # Root layout
└── README.md
```

### Step 3: Run the Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🎨 Component Design Overview

### 1. **AppAppBar** - Navigation Component
**Purpose**: Top navigation bar with dropdown menus

**Key Features**:
- Full-width, edge-to-edge design
- Dropdown menus for Products, Solutions, Community, Resources
- Multi-column mega menu for Solutions
- Figma SVG logo integration
- User avatar and action buttons
- Mobile-responsive drawer menu

**Technical Implementation**:
```typescript
- Uses MUI Menu component for dropdowns
- Styled with alpha transparency and blur effects
- MouseEvent handlers for menu state management
- Conditional rendering for mobile vs desktop
```

**Styling Highlights**:
- No border-radius (flat design)
- Glass-morphism effect with backdrop blur
- Border bottom separator instead of shadows

---

### 2. **Pricing** - Pricing Cards Component
**Purpose**: Display pricing tiers with feature breakdowns

**Key Features**:
- 4 pricing tiers: Starter (Free), Professional, Organization, Enterprise
- Monthly/Annual billing toggle
- Seat type breakdown (Collab, Dev, Full seat)
- Interactive pricing display with emoji icons
- Black CTA buttons
- Feature lists with checkmarks

**Technical Implementation**:
```typescript
- useState for billing toggle state
- ToggleButtonGroup for Monthly/Annual switch
- Dynamic price calculation based on seat type
- Grid layout for responsive cards
- Nested pricing plans with icon arrays
```

**Styling Highlights**:
- Minimal borders, no shadows
- Black buttons for primary actions
- Outlined buttons for secondary actions
- Green checkmarks for features
- Custom badge components for "NEW" and "BETA"

---

### 3. **Features** - Seat Comparison Component
**Purpose**: Show feature differences between seat types

**Key Features**:
- 3-column grid layout
- Card-based design
- Emoji icons for product features
- Underlined product names with colored underlines
- Feature descriptions with icons

**Technical Implementation**:
```typescript
- Static data structure with seat features
- Custom Typography with underline styling
- Box component for icon + text layout
- Responsive grid system
```

**Styling Highlights**:
- Light background color
- Colored text decorations matching product themes
- Consistent spacing with MUI's gap prop
- Border separators between cards

---

### 4. **FAQ** - Feature Comparison Table
**Purpose**: Comprehensive feature comparison across all plans

**Key Features**:
- Accordion-based sections (Figma Design, Dev Mode, FigJam, etc.)
- Seat selector dropdown
- Toggle between "All features" and "Key features"
- 5-column table layout
- Green checkmarks, gray minus icons, and custom text values

**Technical Implementation**:
```typescript
- Accordion component for expandable sections
- useState for tracking expanded sections
- Select dropdown for seat filtering
- ToggleButtonGroup for view mode switching
- Grid-based table layout
- Custom renderFeatureValue function for different value types
```

**Data Structure**:
```typescript
interface Feature {
  name: string;
  starter: boolean | string;
  professional: boolean | string;
  organization: boolean | string;
  enterprise: boolean | string;
  isKeyFeature?: boolean; // Controls visibility in "Key features" mode
}
```

**Styling Highlights**:
- Table header with bold typography
- Border separators between rows
- Centered icons and text
- Accordion styling without default MUI shadows

---

### 5. **PricingFAQ** - Sticky Sidebar FAQ
**Purpose**: FAQ section with sticky sidebar layout

**Key Features**:
- 40% width sticky sidebar
- 60% width scrollable FAQ list
- Light green/cream background (#F0F4E8)
- Accordion-based Q&A
- Only one accordion open at a time

**Technical Implementation**:
```typescript
- Grid layout: 40% (sticky) + 60% (scrollable)
- position: sticky with top offset
- useState for single-panel expansion control
- Custom accordion styling with transparent background
```

**Styling Highlights**:
- Cream/beige background color
- Thin border separators
- Clean, minimal accordion design
- Underlined "See more FAQs" link

---

### 6. **LogoCollection** - Animated Logo Carousel
**Purpose**: Showcase trusted companies with infinite scroll

**Key Features**:
- Continuous horizontal scrolling animation
- Seamless infinite loop
- Grayscale filter on logos
- Gradient fade edges
- 18+ company logos

**Technical Implementation**:
```typescript
- CSS keyframes for scroll animation
- Logo duplication for seamless loop
- transform: translateX(-50%) animation
- Gradient overlays with ::before and ::after pseudo-elements
```

**Animation Details**:
```typescript
const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

animation: `${scroll} 40s linear infinite`
```

**Styling Highlights**:
- Cream background (#F5F5DC)
- Grayscale and opacity filters
- Edge gradients for fade effect
- 40-second animation loop

---

### 7. **Footer** - Multi-column Footer
**Purpose**: Comprehensive site footer with links

**Key Features**:
- 4-column grid layout
- Logo and social media icons
- Product, Use Cases, Resources, Company sections
- Badge tags for NEW/BETA products
- Cookie settings and language selector
- Dark theme (#000 background)

**Technical Implementation**:
```typescript
- Grid layout with responsive columns
- IconButton components for social links
- Badge components for product tags
- Link components with hover effects
- Bottom bar with border separator
```

**Styling Highlights**:
- Black background with white text
- Gray section headers (uppercase)
- Small badge components
- Hover underline effects on links
- Social icons with gray backgrounds

---

## 🔧 Key MUI Components Used

### Layout Components
- `Container` - Max-width content wrapper
- `Box` - Flexible container with sx prop
- `Grid` - Responsive grid system

### Navigation Components
- `AppBar` - Top navigation bar
- `Toolbar` - AppBar content container
- `Drawer` - Mobile menu drawer
- `Menu` - Dropdown menus
- `MenuItem` - Menu items

### Input Components
- `Button` - Action buttons
- `IconButton` - Icon-only buttons
- `ToggleButton` / `ToggleButtonGroup` - Toggle switches
- `Select` - Dropdown selector
- `Accordion` / `AccordionSummary` / `AccordionDetails` - Expandable sections

### Display Components
- `Typography` - Text elements
- `Card` / `CardContent` / `CardActions` - Card containers
- `Chip` - Small label/badge
- `Divider` - Section separator
- `Avatar` - User avatar
- `Link` - Clickable links

### Icons
- `KeyboardArrowDownIcon` - Dropdown arrows
- `MenuIcon` - Hamburger menu
- `CloseRoundedIcon` - Close icon
- `CheckCircleIcon` - Checkmarks
- `RemoveCircleOutlineIcon` - Minus icons
- Social media icons (X, YouTube, Instagram, Facebook)

---

## 🎨 Styling Approach

### 1. **MUI's `sx` Prop**
Primary styling method used throughout the project:

```typescript
<Box
  sx={{
    bgcolor: '#F0F4E8',
    py: { xs: 6, sm: 10 },
    px: { xs: 2, sm: 4, md: 8 },
  }}
>
```

**Benefits**:
- Responsive design with breakpoint-based values
- Direct access to theme variables
- Type-safe styling
- No separate CSS files needed

### 2. **styled() API**
Used for complex component styling:

```typescript
const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backdropFilter: 'blur(24px)',
  backgroundColor: alpha(theme.palette.background.default, 0.4),
}));
```

### 3. **Responsive Design Patterns**

```typescript
// Object syntax for breakpoints
sx={{
  fontSize: { xs: '32px', sm: '42px', md: '52px' },
  display: { xs: 'none', md: 'flex' },
}}

// Grid layout
gridTemplateColumns: { xs: '1fr', md: '40% 1fr' }
```

**Breakpoints**:
- `xs`: 0px+ (mobile)
- `sm`: 600px+ (tablet)
- `md`: 900px+ (desktop)
- `lg`: 1200px+ (large desktop)

---

## 🚨 Common Issues & Solutions

### Issue 1: Module Not Found Errors

**Error**: `Cannot find module '@mui/material'`

**Solution**:
```bash
npm install @mui/material @emotion/react @emotion/styled
```

---

### Issue 2: Icons Not Found

**Error**: `Cannot find module '@mui/icons-material/Menu'`

**Solution**:
```bash
npm install @mui/icons-material
```

---

### Issue 3: "use client" Directive

**Error**: Components using hooks not working

**Solution**: Add `'use client';` at the top of component files that use:
- `useState`, `useEffect`, etc.
- Browser APIs
- Event handlers
- MUI interactive components

```typescript
'use client';

import { useState } from 'react';
// ... rest of component
```

---

### Issue 4: Import React

**Question**: Do I need to import React in Next.js 13+?

**Answer**: No! Next.js 13+ with App Router automatically imports React. You only need to import specific hooks:

```typescript
// ❌ Not needed
import * as React from 'react';

// ✅ Only import what you use
import { useState, useEffect } from 'react';
```

---

## 📱 Responsive Design Features

1. **Mobile Navigation**: Drawer menu for mobile devices
2. **Grid Layouts**: Stack columns on mobile, multi-column on desktop
3. **Typography Scaling**: Smaller fonts on mobile
4. **Sticky Positioning**: Disabled on mobile, enabled on desktop
5. **Padding/Spacing**: Reduced spacing on smaller screens

---

## 🎯 Design Principles Applied

### 1. **Minimalism**
- No excessive shadows or gradients
- Clean borders instead of heavy shadows
- Flat, modern design aesthetic

### 2. **Consistency**
- Uniform spacing using MUI theme
- Consistent color palette
- Standardized component patterns

### 3. **Accessibility**
- Proper semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast

### 4. **Performance**
- CSS-in-JS optimization with Emotion
- No external CSS files
- Efficient re-renders with proper state management

---

## 🔄 Animation Implementation

### Logo Carousel Animation

```typescript
const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

// Applied to container
animation: `${scroll} 40s linear infinite`
```

**How it works**:
1. Logos array is duplicated
2. Container width is 200% of viewport
3. Animation moves container left by 50%
4. Creates seamless infinite loop

---

## 📝 Customization Guide

### Change Colors

```typescript
// In any component
sx={{
  bgcolor: '#YOUR_COLOR',
  color: 'text.primary', // Uses theme color
}}
```

### Modify Pricing Data

Edit the `tiers` array in `Pricing.tsx`:

```typescript
const tiers = [
  {
    title: 'Your Plan Name',
    price: '99',
    description: ['Feature 1', 'Feature 2'],
    // ...
  },
];
```

### Add FAQ Questions

Edit the `faqs` array in `PricingFAQ.tsx`:

```typescript
const faqs = [
  {
    question: 'Your question?',
    answer: 'Your answer here.',
  },
];
```

### Toggle Feature Visibility

In `FAQ.tsx`, use the `isKeyFeature` flag:

```typescript
{
  name: 'Your Feature',
  starter: true,
  professional: true,
  organization: true,
  enterprise: true,
  isKeyFeature: true, // Shows in "Key features" mode
}
```

---

## 🌟 Best Practices Used

1. **Component Composition**: Small, reusable components
2. **Type Safety**: TypeScript interfaces for props and data
3. **State Management**: Local state with useState
4. **Responsive First**: Mobile-first design approach
5. **Semantic HTML**: Proper use of semantic elements
6. **Clean Code**: Consistent formatting and naming
7. **Performance**: Minimal re-renders and optimized animations

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Material-UI Documentation](https://mui.com/material-ui/getting-started/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Emotion Documentation](https://emotion.sh/docs/introduction)

---

## 🤝 Contributing

Feel free to customize and extend this project for your needs!

---

## 📄 License

This project is open source and available for personal and commercial use.

---

## 🙏 Acknowledgments

- Design inspiration from [Figma's Pricing Page](https://figma.com/pricing)
- Built with [Material-UI](https://mui.com)
- Powered by [Next.js](https://nextjs.org)

---

**Built with ❤️ using Next.js and Material-UI**