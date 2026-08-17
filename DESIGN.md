# Design System: Kapil Kumar Arya Portfolio

## Philosophy
The portfolio is designed as a modern editorial engineering portfolio. It avoids generic "cyberpunk" or "dark mode neon" aesthetics in favor of a warm, sophisticated, and highly readable design. It should feel like premium paper or a high-end product portfolio.

## Color Palette
The primary canvas is a warm cream, with dark ink typography and subtle terracotta and gold accents.

### Backgrounds
- **Primary Background**: Warm Cream (`#F6F1E8`)
- **Alternative Surface**: Slightly lighter cream (`#FBF8F2`)
- **Card / Bento Surface**: Warm Beige (`#EDE5D8`)
- **Secondary Card**: (`#E5DACB`)

### Typography Colors
- **Primary Text**: Deep Warm Brown / Ink (`#29241F`)
- **Secondary Text**: Muted Brown-Gray (`#756D64`)
- **Tertiary Text**: (`#9B9389`)

### Accents & Borders
- **Border**: (`#D9CFC0`)
- **Primary Accent**: Muted Terracotta / Warm Orange (`#C96F45`)
- **Secondary Accent**: Soft Muted Gold (`#C79A58`)

## Typography
- **Primary Font**: Inter (sans-serif)
- **Hierarchy (Desktop)**:
  - Hero heading: 72–96px
  - Section headings: 44–60px
  - Subheadings: 22–30px
  - Body: 16–18px
  - Metadata: 11–14px (uppercase, slight letter spacing)
- **Hierarchy (Mobile)**:
  - Hero: 42–56px
  - Section headings: 34–42px
  - Body: 15–17px

## Bento Grid
- Clean, rectangular cards with moderate border radius.
- Thin borders.
- Spacious, editorial feel.
- No heavy shadows, floating glass cards, or glowing borders.

## Animation
- Extremely subtle and performant.
- Micro interactions: 150–200ms
- Card hover: 200–250ms
- Section reveal: 350–500ms (opacity 0 → 1, translateY 12-20px → 0)
- Page transition: 200–300ms
- Respect `prefers-reduced-motion`.

## Accessibility
- Semantic HTML
- Keyboard navigation & focus states
- Proper contrast
- ARIA where necessary
