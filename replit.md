# MyCarz.ae - Premium Car Service Landing Page

## Overview

MyCarz.ae is a landing page for a premium automotive repair and maintenance service based in Dubai, UAE. The application provides an online booking system, emergency roadside assistance requests, and showcases services offered. The design follows a luxury automotive aesthetic inspired by Mercedes-Benz and BMW service websites, with Dubai-centric elements and a professional, trust-building approach.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (New York style variant)
- **Animations**: Framer Motion for smooth animations and infinite slider effects
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **Development**: tsx for TypeScript execution
- **Production Build**: esbuild bundles server code

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` defines database tables
- **Migrations**: Drizzle Kit handles schema migrations (`db:push` command)
- **Current Storage**: In-memory storage implementation exists as fallback (`server/storage.ts`)

### Design System
- **Typography**: Montserrat (headings), Open Sans (body text)
- **Color Scheme**: Uses CSS custom properties with light/dark mode support
- **Component Style**: Premium automotive aesthetic with subtle elevations and hover effects
- **Responsive**: Mobile-first approach with tablet and desktop breakpoints

### Project Structure
```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── ui/         # shadcn/ui components
│   │   │   └── examples/   # Component examples
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions
│   │   └── pages/          # Page components
├── server/                 # Express backend
│   ├── index.ts            # Server entry point
│   ├── routes.ts           # API route definitions
│   ├── storage.ts          # Data storage interface
│   └── vite.ts             # Vite dev server integration
├── shared/                 # Shared code between client/server
│   └── schema.ts           # Drizzle database schema
└── attached_assets/        # Static assets and images
```

### Path Aliases
- `@/*` → `./client/src/*`
- `@shared/*` → `./shared/*`
- `@assets` → `./attached_assets`

## External Dependencies

### Database
- **PostgreSQL**: Primary database (via `@neondatabase/serverless`)
- **Drizzle ORM**: Database queries and schema management
- **connect-pg-simple**: PostgreSQL session storage

### UI Libraries
- **Radix UI**: Accessible component primitives (dialog, select, popover, etc.)
- **Lucide React**: Icon library
- **React Icons**: Additional icon sets (brand icons)
- **Embla Carousel**: Carousel/slider component
- **react-day-picker**: Calendar component
- **react-use-measure**: DOM measurement hook
- **vaul**: Drawer component

### Form & Validation
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **Zod**: Schema validation
- **drizzle-zod**: Drizzle to Zod schema generation

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx/tailwind-merge**: Class name utilities

### Development Tools
- **Vite**: Build tool and dev server
- **@replit/vite-plugin-***: Replit-specific development plugins
- **TypeScript**: Type checking
- **esbuild**: Production bundling for server