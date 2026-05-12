---
name: Dent AL Digital Supply
colors:
  surface: '#fdf7ff'
  surface-dim: '#ded7e6'
  surface-bright: '#fdf7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f1ff'
  surface-container: '#f2ebfa'
  surface-container-high: '#ece5f4'
  surface-container-highest: '#e6e0ee'
  on-surface: '#1d1a24'
  on-surface-variant: '#494455'
  inverse-surface: '#322f3a'
  inverse-on-surface: '#f5eefd'
  outline: '#7a7487'
  outline-variant: '#cac3d8'
  surface-tint: '#6833ea'
  primary: '#632ce5'
  on-primary: '#ffffff'
  primary-container: '#7c4dff'
  on-primary-container: '#fcf6ff'
  inverse-primary: '#cdbdff'
  secondary: '#605a7c'
  on-secondary: '#ffffff'
  secondary-container: '#ded5fd'
  on-secondary-container: '#615b7c'
  tertiary: '#904500'
  on-tertiary: '#ffffff'
  tertiary-container: '#b55800'
  on-tertiary-container: '#fff7f4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e8deff'
  primary-fixed-dim: '#cdbdff'
  on-primary-fixed: '#20005f'
  on-primary-fixed-variant: '#4f00d0'
  secondary-fixed: '#e6deff'
  secondary-fixed-dim: '#cac1e8'
  on-secondary-fixed: '#1c1735'
  on-secondary-fixed-variant: '#484263'
  tertiary-fixed: '#ffdbc7'
  tertiary-fixed-dim: '#ffb688'
  on-tertiary-fixed: '#311300'
  on-tertiary-fixed-variant: '#733600'
  background: '#fdf7ff'
  on-background: '#1d1a24'
  surface-variant: '#e6e0ee'
typography:
  headline-xl:
    fontFamily: Lexend
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Lexend
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Lexend
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  margin-page: 1.25rem
  gutter-grid: 1rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 1.5rem
  section-gap: 2.5rem
---

## Brand & Style

This design system is tailored for a professional B2B environment, specifically serving the dental healthcare industry. The brand personality is rooted in **trust, efficiency, and medical precision**. It bridges the gap between high-end e-commerce and clinical utility.

The chosen style is **Modern Corporate with Soft Elevation**. It utilizes a clean, "medical-modern" aesthetic characterized by high-density whitespace, a vibrant but professional purple palette, and large radii to convey approachability. The interface avoids clinical sterility by using soft depth and saturated accent colors, ensuring that dental professionals feel they are using a high-performance tool rather than a generic utility.

**Key Brand Pillars:**
- **Reliability:** Clear hierarchy and consistent interaction patterns.
- **Efficacy:** Streamlined workflows for rapid ordering and inventory management.
- **Innovation:** A forward-thinking visual language that reflects modern dental technology.

## Colors

The color palette is anchored by **Deep Purple (#7C4DFF)**, which provides a sense of authority and modernity. This is balanced by **Soft Purple (#E0D7FF)**, used for secondary actions, background containers, and decorative elements to soften the interface.

- **Primary:** Use for main CTAs, active states, and brand-critical elements.
- **Secondary:** Use for subtle backgrounds, tags, and icon containers.
- **Background:** Strictly white (#FFFFFF) for surfaces to maintain a clean, clinical feel. 
- **Neutral:** Dark Gray (#1A1A1A) for maximum legibility in typography, with a lighter gray (#6B7280) for supporting metadata.
- **Surface Accent:** A very faint purple-tinted white for section backgrounds to distinguish between different content areas without introducing heavy borders.

## Typography

The typography strategy uses a pairing of **Lexend** for headings and **Inter** for body and UI elements. Lexend's geometric clarity provides a friendly, modern touch that remains highly readable, while Inter offers the technical precision required for dense product specifications and inventory lists.

- **Headlines:** Reserved for page titles, section headers, and product names. Lexend's unique character makes the B2B experience feel bespoke.
- **Body Text:** Inter is used for all descriptive text, product details, and long-form content to ensure comfort during extended use.
- **Labels:** Used for navigation elements, buttons, and form headers. Bold weights in Inter are used to create clear tap targets and structural clarity.

## Layout & Spacing

This design system employs a **Fluid-to-Fixed Grid** approach optimized for mobile devices. The vertical rhythm is based on an 8px baseline to ensure consistency across all components.

- **Margins:** A standard 20px (1.25rem) margin on the left and right sides of the screen keeps content comfortably away from device edges.
- **Content Blocks:** Layouts use a single-column or two-column stack. For product grids, a 2-column layout with a 16px gutter is standard.
- **Safe Areas:** All interactive elements must respect a minimum touch target height of 48px, even if the visual representation is smaller.
- **Vertical Spacing:** Use 40px (2.5rem) to separate major sections (e.g., "Recently Ordered" vs "Featured Supplies").

## Elevation & Depth

To maintain a "medical-modern" vibe, this design system avoids heavy shadows. Instead, it uses **Ambient Tonal Depth**. Hierarchy is established through subtle layering:

- **Level 0 (Base):** White background (#FFFFFF).
- **Level 1 (Cards):** Low-opacity Deep Purple shadow (Color: #7C4DFF, Alpha: 8%, Y: 4, Blur: 12). Used for product cards and service items.
- **Level 2 (Floating):** Medium-opacity shadow (Color: #7C4DFF, Alpha: 12%, Y: 8, Blur: 24). Used for primary action buttons and floating navigation bars.
- **Level 3 (Modals):** High-diffusion shadow (Color: #000000, Alpha: 15%, Y: 12, Blur: 32) with a background dim of 40%.

Translucency (Glassmorphism) is used sparingly, primarily for the top navigation bar and bottom navigation background, allowing the vibrant brand colors to peek through while maintaining legibility.

## Shapes

The shape language is characterized by **Generous Radii**. This design system uses a standard 16px radius for primary containers to evoke a sense of safety and modernity.

- **Standard (16px):** Used for product cards, search bars, and main content containers.
- **Large (24px):** Used for promotional banners and bottom sheet modals.
- **Full (Pill):** Used for secondary buttons, status chips, and the active indicator in the navigation bar.
- **Input Fields:** Use a 12px radius to balance the larger card shapes with the need for structural stability in forms.

## Components

### Buttons
- **Primary:** Deep Purple background, White text. High-contrast, 16px radius.
- **Secondary:** Soft Purple background, Deep Purple text. No shadow, 16px radius.
- **Icon Buttons:** Circular or Soft-Square (12px) with a Soft Purple wash background.

### Search Bar
- Prominent, full-width component with a 16px radius. 
- Background: #F5F3FF (Surface Accent).
- Leading icon in Deep Purple; placeholder text in Gray 500.

### Cards
- **Product Cards:** White background with a Level 1 shadow. Image at top, followed by Lexend Headline-md for name, and Inter Label-sm for price/unit.
- **Service Icons:** Circular containers in Soft Purple (#E0D7FF) with custom-drawn Deep Purple glyphs.

### Inputs & Forms
- Outlined style with a 1px border (#E0D7FF).
- Focus state: Border thickens to 2px in Deep Purple with a light purple glow.
- Labels are positioned outside the input field for maximum clarity.

### Chips & Status
- **Stock Status:** Pill-shaped, small labels. Green (#00C853) for "In Stock," Red (#FF5252) for "Low Stock."
- **Categories:** Soft Purple background with deep purple text, used for filtering supply categories.