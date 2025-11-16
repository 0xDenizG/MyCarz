# MyCarz.ae Landing Page Design Guidelines

## Design Approach
Premium automotive service aesthetic inspired by Mercedes-Benz and BMW Service websites. Professional, trust-building design with Dubai-centric elements and modern luxury feel.

## Typography System
**Primary Font:** Montserrat (headings, navigation, CTAs)
- Hero Headline: 3.5rem/4rem (desktop), 2.25rem (mobile), font-weight 700
- Section Headers: 2.5rem/3rem (desktop), 1.875rem (mobile), font-weight 600
- Card Titles: 1.5rem, font-weight 600

**Secondary Font:** Open Sans (body text, descriptions)
- Body Text: 1rem, font-weight 400, line-height 1.75
- Card Descriptions: 0.9375rem, line-height 1.6
- Button Text: 1rem, font-weight 600

## Layout & Spacing
**Spacing Scale:** Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistency
- Section Padding: py-20 (desktop), py-12 (mobile)
- Container Max-Width: max-w-7xl with px-6 (mobile), px-8 (desktop)
- Card Spacing: gap-8 for grids

## Component Library

### Hero Section
Full-width section (min-h-screen) with automotive imagery backdrop, centered content overlay with gradient backdrop for text legibility. Headline + subheadline + dual CTAs ("Book Service" primary azure button, "Emergency Assistance" secondary outlined button with backdrop-blur).

### Service Cards Grid
3-column grid (desktop), 2-column (tablet), 1-column (mobile). Each card features: icon at top, service title, 2-3 line description, and subtle hover elevation. Services include: Engine Repair, Oil Change, Brake Service, AC Maintenance, Tire Service, Battery Replacement, Diagnostic Scanning, Detailing.

### Booking System
Two-column layout (desktop): left side has service type dropdown, date/time pickers, vehicle details (make/model/year dropdowns). Right side shows booking summary card with selected details and contact form (name, phone, email). Single column on mobile with summary at bottom.

### Emergency Assistance Section
Split layout: left side has large emergency phone number display with direct call button and WhatsApp option. Right side features quick emergency form (name, phone, location dropdown for Dubai areas, issue description). Background uses subtle UAE green accent.

### Trust Elements
Client testimonials section with 3-column cards showing customer photo placeholders, star ratings, quote, and name/vehicle info. Below that, certification badges row displaying UAE-authorized service badges.

### Footer
Multi-column layout: Company info + Quick Links + Services + Contact details. Includes Dubai location map integration placeholder and social media icons.

## Dubai-Centric Elements
- Dubai skyline silhouette graphic in hero or section dividers
- Location selector featuring Dubai areas (Dubai Marina, Downtown Dubai, JBR, Deira, etc.)
- Arabic-friendly layout with RTL consideration in mind (left-aligned for English)
- UAE certification badges and local business credentials
- Contact section emphasizes local UAE phone number format

## Images

**Hero Image (Required):**
Premium automotive service imagery - high-end car in modern service bay with professional technicians. Alternative: sleek luxury vehicle on Dubai roads with Burj Khalifa in background. Image spans full viewport width with dark overlay (opacity 40%) for text contrast.

**Service Section Background:**
Subtle automotive texture or pattern, very light opacity

**Emergency Section:**
Background image of roadside assistance vehicle or mechanic with car, tinted with UAE green overlay

**Testimonials:**
Customer photo placeholders (150x150px circular avatars)

**Footer:**
Dubai location map integration showing service center location

## Interaction Patterns
- Smooth scroll behavior between sections
- Card hover states: subtle lift (translateY -2px) with shadow increase
- Form inputs: focus state with azure border glow
- Primary buttons: solid azure background with slight darkening on hover
- Buttons on images use backdrop-blur-md for glass-morphism effect
- Emergency call button pulses subtly to draw attention

## Accessibility
- High contrast ratios maintained (charcoal text on white, white text on dark backgrounds)
- Focus states clearly visible with azure outline
- Form labels clearly associated with inputs
- Touch-friendly button sizes (min 44px height) for mobile

## Mobile Optimization
- Hamburger navigation menu
- Stacked single-column layouts
- Tap-to-call buttons for phone numbers
- Simplified booking form with step-by-step progression
- Fixed bottom CTA bar with "Book Now" and "Emergency" quick actions