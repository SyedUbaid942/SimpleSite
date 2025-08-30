# Overview

This is a full-stack web application built with React, TypeScript, and Express. It's a modern business landing page featuring a contact form with database persistence. The application uses a monorepo structure with shared code between frontend and backend, implementing modern web development practices with shadcn/ui components, Tailwind CSS for styling, and PostgreSQL with Drizzle ORM for data management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom configuration for development and production

## Backend Architecture  
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe queries
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Storage Layer**: Abstracted storage interface with in-memory fallback (MemStorage)
- **API Design**: RESTful endpoints with proper error handling and validation
- **Development Setup**: Custom Vite integration for SSR development mode

## Database Schema
- **Users Table**: Basic user management with username/password
- **Contact Submissions Table**: Stores form submissions with name, email, message, and timestamps
- **Schema Validation**: Zod schemas for runtime validation matching database structure

## Development Workflow
- **Monorepo Structure**: Shared types and schemas between client and server
- **Type Safety**: End-to-end TypeScript with shared interfaces
- **Hot Reload**: Vite development server with Express middleware integration
- **Build Process**: Separate client (Vite) and server (esbuild) build processes

## Design System
- **Component Library**: Complete shadcn/ui implementation with 40+ components
- **Theme System**: CSS variables-based theming with light/dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Radix UI primitives ensure ARIA compliance and keyboard navigation

# External Dependencies

## Database and ORM
- **PostgreSQL**: Primary database (configured for Neon serverless)
- **Drizzle ORM**: Type-safe database queries and migrations
- **connect-pg-simple**: PostgreSQL session store for Express

## UI and Styling
- **Radix UI**: Accessible component primitives (40+ packages)
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant management

## Development and Build Tools
- **Vite**: Frontend build tool and development server
- **esbuild**: Server-side bundling for production
- **TypeScript**: Type checking and compilation
- **tsx**: TypeScript execution for development

## Runtime Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation and schema parsing
- **Wouter**: Lightweight React router
- **date-fns**: Date manipulation utilities

## Development Integrations
- **Replit**: Platform-specific plugins and error handling
- **PostCSS**: CSS processing with Tailwind and Autoprefixer