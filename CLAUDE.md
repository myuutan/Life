# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev --turbopack` - Start development server (uses Turbopack for faster builds)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Architecture

This is a Next.js 15 App Router project that combines two main applications:

### Weather Application (Primary)
- **Main Entry**: `app/page.tsx` displays the Weather component
- **Core Component**: `components/weather.tsx` - manages geolocation, weather fetching, and state
- **API Integration**: Uses OpenWeatherMap API for current weather and 5-day forecast
- **Geolocation**: Auto-detects user location with fallback to Tokyo
- **Data Flow**: Location → API calls → Weather/Forecast display components
- **API Route**: `app/api/geocode/route.ts` provides geocoding via Nominatim (OpenStreetMap)

### Task Management System (Secondary)
- **Route**: `/tasks` - Task management interface  
- **Components**: `InputTask`, `TaskList`, `Task` components
- **State Management**: Uses SWR for data fetching in `hooks/useTasks.ts`
- **Backend**: Expects task API at `http://localhost:8000/api/task` (external service)

### Key Technical Patterns

**State Management**: Uses React hooks with SWR for server state management. Weather app manages local state for coordinates and weather data.

**Data Fetching**: 
- Weather: Direct fetch to OpenWeatherMap API with error handling
- Tasks: SWR with custom fetcher function for caching and revalidation
- Coordinates: SWRMutation hook for city-to-coordinates conversion

**Styling**: TailwindCSS v4 with custom configuration, uses Geist font family

**TypeScript**: Comprehensive type definitions in `types/weather.ts` for OpenWeatherMap API responses

### Environment Variables

Requires `NEXT_PUBLIC_API_KEY` for OpenWeatherMap API access.

### Mobile Responsiveness

The application is mobile-responsive with grid layouts that adapt from `sm:p-20` to `p-8` padding and flexible item alignment.