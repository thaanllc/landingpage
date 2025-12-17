THAAN CALCULATOR — THEME ALIGNMENT UPDATE (thaancharcoal.com)

Date: 2025-12-17

Goal
- Visually align this Vite/React landing page with the current thaancharcoal.com brand look, while preserving all content and page structure.
- Styling-only changes: colors, typography, corner radius, borders/shadows, and subtle background motif.

What changed (high-level)
1) Brand colors
   - Updated the global design tokens (CSS variables) to match thaancharcoal.com’s Shopify theme color schemes:
     - Thaan red:   #dd4e47
     - Thaan yellow:#fff404
     - Thaan blue:  #7cc8e8
     - Deep tone:   #5b211d / #121212
   - Mapped these into shadcn/Tailwind token variables (primary/secondary/accent, etc.) so existing components inherit the new palette.

2) Typography
   - Switched display/heading type from Playfair Display to Oswald (matching thaancharcoal.com header font setting).
   - Kept body as system sans-serif (matching thaancharcoal.com body setting).
   - Updated headline utility classes to use Oswald + tracking for the “bold/condensed” look.

3) Shapes + surfaces (Dawn-like “flat” UI)
   - Cards/containers: square corners (rounded-none) and reduced shadows (shadow-none).
   - Buttons: 10px radius (rounded-[10px]) with crisp borders and flat hover states.
   - Inputs: square corners (rounded-none).
   - Pills/badges: ~40px radius (rounded-[40px]) to match variant pill styling.

4) Background motif
   - Added a subtle, fixed radial-gradient motif using brand colors at low opacity for a consistent “Thaan” visual texture.

Files changed
- src/index.css
- tailwind.config.ts
- package.json (added @fontsource/oswald dependency)
- src/components/ui/button.tsx
- src/components/ui/input.tsx
- src/components/ui/card.tsx
- src/components/ui/badge.tsx
- src/components/ui/alert.tsx
- src/components/ui/alert-dialog.tsx
- src/components/LeadCaptureForm.tsx
- src/components/FeatureBlock.tsx
- src/components/TestStepCard.tsx
- src/components/TestimonialCard.tsx
- src/components/VideoProofCard.tsx
- src/components/OrderingSection.tsx
- src/components/StickyMobileCTA.tsx

Validation notes
- Visual consistency: The site’s styling is now driven by the updated global tokens, so all pages/components share the same palette, typography, corner radius, and flat/bordered aesthetic.
- Functionality: No business logic or routing code was changed; edits were limited to CSS variables and className styling.
- Build/runtime: This environment is offline, so dependency installation and a full Vite build could not be executed here. 
  Recommended quick check after unzip:
    1) npm install
    2) npm run dev
    3) Verify: CTA buttons, form inputs, accordion, toast, and NotFound page all render with the updated brand styling.
