# BloodConnect - Blood Donation Management System

## Overview

BloodConnect is a full-stack blood donation management platform built with React, Express, and TypeScript. The application connects blood donors with those in need through a streamlined request and response system. It features real-time blood request management, donor compatibility matching, user authentication, and persistent PostgreSQL database storage.

## Recent Changes

**July 22, 2025**
- ✅ **Database Integration Completed**: Successfully migrated from in-memory storage to PostgreSQL database
  - Created database connection with Neon serverless PostgreSQL
  - Implemented DatabaseStorage class replacing MemStorage
  - Added sessions table for authentication support
  - Defined explicit table relations for users, blood_requests, and donations
  - Pushed schema changes to production database via `npm run db:push`

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom medical-themed color palette
- **State Management**: React Context for authentication state
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Authentication**: bcrypt for password hashing (session-based auth ready)
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Style**: RESTful endpoints under `/api` prefix

### Project Structure
- **Monorepo Layout**: Client and server code in same repository
- **Shared Code**: Common schemas and types in `/shared` directory
- **Development Setup**: Integrated Vite dev server with Express API proxy

## Key Components

### Authentication System
- User registration and login with email/password
- Password hashing using bcrypt
- User profile management with medical information (blood type, age, location)
- Context-based authentication state management

### Blood Request Management
- Create, view, and respond to blood requests
- Request categorization by urgency levels (URGENT, HIGH, MEDIUM, LOW)
- Blood type compatibility matching
- Hospital and location-based filtering
- Real-time status tracking (active, fulfilled, expired)

### Donor Matching System
- Blood type compatibility algorithm
- Location-based donor discovery
- Donor availability tracking
- Last donation date management for eligibility

### UI/UX Design
- Medical-themed design with red primary colors
- Responsive layout for mobile and desktop
- Accessibility-focused components from Radix UI
- Toast notifications for user feedback
- Blood compatibility chart for education

## Data Flow

### User Registration/Login Flow
1. User submits credentials through React Hook Form
2. Frontend validates data using Zod schemas
3. API endpoint processes request with bcrypt for passwords
4. Success response updates authentication context
5. User redirected to dashboard

### Blood Request Flow
1. Authenticated user creates blood request
2. Form validation ensures required medical information
3. Request stored in database with timestamp and status
4. Other users can view and respond to requests
5. Compatibility matching suggests relevant donors

### Data Persistence
- All data stored in PostgreSQL via Drizzle ORM
- Schema-first approach with shared TypeScript types
- Database migrations managed through Drizzle Kit
- PostgreSQL database connected via Neon Database with environment variables
- Database tables: users, blood_requests, donations, sessions
- Full relational mapping with explicit relations defined

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Class Variance Authority**: Conditional CSS class utilities

### Data and State Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state and validation
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting

### Backend Dependencies
- **Drizzle ORM**: Type-safe database toolkit
- **Neon Database**: Serverless PostgreSQL provider
- **bcrypt**: Password hashing and comparison
- **Express**: Web application framework

### Development Tools
- **Vite**: Fast build tool and dev server
- **TypeScript**: Static type checking
- **ESLint**: Code linting and formatting
- **PostCSS**: CSS processing with Tailwind

## Deployment Strategy

### Development Environment
- Vite dev server for frontend with HMR
- Express server with TypeScript compilation via `tsx`
- Integrated development with API proxy
- Environment variables for database connection

### Production Build
- Frontend built with Vite to `dist/public`
- Backend bundled with esbuild to `dist/index.js`
- Single deployment artifact with static file serving
- PostgreSQL database hosted on Neon

### Environment Configuration
- Database URL configuration via environment variables
- Separate development and production database instances
- Drizzle migrations for schema management
- Node.js production server with Express static serving

### Key Architectural Decisions

1. **Monorepo Structure**: Chosen for shared type safety between frontend and backend, simplified deployment, and easier development workflow.

2. **Drizzle ORM**: Selected for type safety, PostgreSQL compatibility, and better performance compared to heavier ORMs like Prisma.

3. **TanStack Query**: Implemented for robust server state management, caching, and optimistic updates in the blood request system.

4. **Shadcn/ui**: Adopted for consistent design system, accessibility compliance, and rapid UI development with customizable components.

5. **Blood Compatibility Logic**: Implemented client-side compatibility matching to reduce server load and provide immediate feedback to users.

6. **Form Validation**: Zod schemas shared between client and server ensure consistent validation and type safety across the application.