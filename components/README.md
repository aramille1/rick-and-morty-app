# AboutSection Component

A responsive Next.js component that recreates the "About" section from the provided design image.

## Features

- **Dark gradient background** with teal/blue styling
- **Responsive grid layout** that adapts to different screen sizes
- **Three service cards** with icons and descriptions:
  - 1:1 Coaching & Consulting (Leaf icon)
  - Step-by-Step Guidance (Bar Chart icon)
  - Live and work on your own terms (Heart icon)
- **Lucide React icons** for consistent iconography
- **Tailwind CSS** for styling with backdrop blur effects
- **Typography** matching the design with serif font for headings

## Usage

```tsx
import AboutSection from '@/components/AboutSection';

export default function Page() {
  return (
    <div>
      <AboutSection />
    </div>
  );
}
```

## Design Elements

- **Section Header**: "About" with red underline accent
- **Main Heading**: "Ready to create meaningful change?" in large serif font
- **Service Cards**: Three cards with consistent styling, icons, and descriptions
- **Color Scheme**: Dark slate background with red accent colors
- **Responsive**: Stacks cards vertically on mobile, horizontal on desktop

## Dependencies

- `lucide-react` for icons (Leaf, BarChart3, Heart)
- `tailwindcss` for styling
- Next.js 15+ compatible

The component is fully self-contained and matches the visual design from the provided image.