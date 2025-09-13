# ConSave - Expense Tracker

## Overview

ConSave is a full-stack expense tracking application built with React, Node.js/Express, and PostgreSQL. It provides users with a comprehensive platform to track expenses, manage budgets, analyze spending patterns, and categorize financial transactions. The application features a modern design system based on Material Design principles and offers both light and dark themes for optimal user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with a custom design system and CSS variables for theming
- **Component Library**: Radix UI primitives with custom shadcn/ui components for consistent UI patterns
- **Build Tool**: Vite for fast development and optimized production builds
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API architecture with proper HTTP status codes and error handling
- **Database ORM**: Drizzle ORM for type-safe database operations and migrations
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Session Management**: In-memory storage implementation with interface for future database integration

### Data Storage Solutions
- **Primary Database**: PostgreSQL for relational data storage
- **ORM Configuration**: Drizzle with PostgreSQL dialect for database schema management
- **Schema Design**: 
  - Expenses table with amount, category, description, and timestamps
  - Categories table with name and color coding
  - Budgets table with monthly limits per category
- **Migration Strategy**: Drizzle Kit for database schema migrations and version control

### Authentication and Authorization
- **Current Implementation**: Basic session-based approach (in development)
- **Future Considerations**: Ready for integration with authentication providers
- **Session Storage**: Configurable storage interface allowing for database or Redis integration

### Component Design System
- **Theme System**: CSS custom properties with light/dark mode support
- **Color Palette**: Emerald green primary colors with semantic color assignments
- **Typography**: Inter font with consistent weight and sizing hierarchies
- **Layout**: Responsive design with mobile-first approach using Tailwind breakpoints
- **Interactive Elements**: Hover and active states with elevation effects for better user feedback

### Development Architecture
- **Monorepo Structure**: Shared TypeScript types and schemas between client and server
- **Development Server**: Vite dev server with Express backend integration
- **Code Organization**: Feature-based component structure with reusable UI components
- **Type Safety**: End-to-end TypeScript with shared schema validation
- **Build Process**: Separate client and server builds with optimized production bundles

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Connection Management**: PostgreSQL connection via environment variables

### UI and Design Libraries
- **Radix UI**: Headless component primitives for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide Icons**: Consistent iconography throughout the application
- **Google Fonts**: Inter font family for typography consistency

### Development and Build Tools
- **Vite**: Frontend build tool with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **TypeScript**: Static typing for both frontend and backend code

### Data Visualization
- **Recharts**: React charting library for expense analytics and budget visualization
- **Chart Components**: Pie charts for category breakdown and bar charts for trends

### Form and Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: Runtime type validation with TypeScript integration
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

### Development Environment
- **Replit Integration**: Specialized plugins for Replit development environment
- **Development Tooling**: Runtime error overlay and cartographer for enhanced debugging