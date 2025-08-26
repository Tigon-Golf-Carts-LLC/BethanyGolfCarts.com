# Bethany Golf Carts - Website Project

## Overview
This project is for Bethany Golf Carts (https://bethanygolfcarts.com), Delaware's premier golf cart dealership serving the Bethany Beach area and surrounding coastal communities. The platform aims to provide a comprehensive online presence for DENAGO and EVOLUTION electric golf cart sales, rentals, and services throughout the Bethany Beach region. Key capabilities include complete inventory management, a rental system with location-based services for all Bethany Beach area municipalities, customer inquiry handling, and detailed business information. The business vision is to serve as a central hub for golf cart sales and rentals, enhancing market presence and customer accessibility across the Delaware coast, from Bethany Beach to Ocean View, and from Fenwick Island to Millville.

## User Preferences
I want iterative development. Ask before making major changes.

## System Architecture

### UI/UX Decisions
- **Color Scheme**: Primary theme color #0e2e55 (dark blue), Orange accent #ff6100 for buttons and highlights.
- **Design Approach**: Responsive design with a mobile-first approach, utilizing modern card-based layouts for pricing and information display.
- **Visuals**: Integration of professional showroom photographs as dynamic background images across all pages for consistent branding.
- **Navigation**: Clean client-side navigation with automatic scroll-to-top functionality.

### Technical Implementations
- **Frontend**: React with TypeScript, Vite build system, Wouter for routing, shadcn/ui with Radix UI for components, Tailwind CSS for styling, TanStack Query for state management, React Hook Form with Zod for forms.
- **Backend**: Node.js with Express.js.
- **Database**: PostgreSQL with Drizzle ORM for data persistence and PostgreSQL-backed user sessions.
- **API**: RESTful endpoints with JSON responses.
- **Code Structure**: Monorepo with clear separation of frontend, backend, and shared code (`shared/schema.ts` for consistent types).
- **SEO**: Comprehensive sitemap.xml, robots.txt, full Schema Markup integration (Location, Vehicle, Service, Website, Person, Product, LocalBusiness, Organization), and individual pages for all Bethany Beach area municipalities for local SEO.
- **PWA Configuration**: Progressive Web App enabled with `site.webmanifest` for enhanced user experience and app shortcuts.

### Feature Specifications
- **Vehicle Inventory**: Detailed listings for DENAGO and EVOLUTION models with specifications and pricing.
- **Rental System**: Location-specific rental services and pricing for all Bethany Beach area municipalities.
- **Contact Management**: Forms and systems for lead capture and customer inquiries.
- **Location-based Services**: Integration of Google Maps embeds with accurate Bethany Beach area coordinates.

## External Dependencies
- **Google Tag Manager (GTM)**: Used for analytics and marketing tag deployment.
- **Google Analytics 4 (GA4)**: Integrated for website analytics.
- **Google Maps**: Embedded for displaying dealership and service area locations.
- **TIGON Golf Carts**: External links for purchase and financing options.

## Recent Updates and Achievements

### ✅ Complete Bethany Golf Carts Rebranding (January 2025)
- **Full Site Conversion**: Successfully converted entire site from Delaware Golf Carts to Bethany Golf Carts branding
- **Domain Migration**: Complete transition to bethanygolfcarts.com throughout all components, pages, and schemas
- **Geographic Focus**: Shifted from statewide Delaware coverage to specialized Bethany Beach area service
- **Location Pages**: Created 12 dedicated location pages for Bethany Beach area communities
- **Service Area**: Bethany Beach, South Bethany, Fenwick Island, Ocean View, Millville, Dagsboro, Frankford, Selbyville, Bethel, Dewey Beach, Rehoboth Beach, and Lewes

### ✅ Technical Infrastructure Updates
- **Map Integration**: Updated all Google Maps embeds to focus on Bethany Beach area with proper coordinates and zoom levels
- **SEO Optimization**: Updated all page titles, descriptions, and metadata for Bethany Beach area focus
- **Schema Markup**: Updated all structured data to reflect Bethany Golf Carts branding and Delaware coastal service area
- **Policy Pages**: Updated all policy and legal pages to reflect new company name and Delaware location
- **Contact Information**: Updated all contact forms, email addresses, and business information throughout the site

### ✅ Content Management System
- **Background Images**: Updated all image references and comments to reflect Bethany Golf Carts branding
- **Municipality Data**: Switched from all Delaware municipalities to focused Bethany Beach area communities
- **Navigation System**: Updated all internal links and routing to use bethanygolfcarts.com domain
- **Component Library**: Updated all reusable components to use Bethany Golf Carts branding consistently

### ✅ User Experience Enhancements
- **Localized Content**: All content now specifically targets Bethany Beach area customers and communities
- **Coastal Positioning**: Marketing and messaging emphasize beach community expertise and coastal Delaware service
- **Community Focus**: Shifted from broad statewide approach to specialized local beach area expertise
- **Professional Standards**: Maintained high-quality professional appearance throughout the rebranding process